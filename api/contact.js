import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 64 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function validateSubmission(payload) {
  const name = String(payload?.name || '').trim();
  const email = String(payload?.email || '').trim();
  const subject = String(payload?.subject || '').trim();
  const message = String(payload?.message || '').trim();

  if (name.length < 2 || name.length > 100) {
    return { error: 'Please enter your name (2-100 characters).' };
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return { error: 'Please enter a valid email address.' };
  }
  if (subject.length < 2 || subject.length > 160) {
    return { error: 'Please enter a subject (2-160 characters).' };
  }
  if (message.length < 5 || message.length > 4000) {
    return { error: 'Please enter a message (5-4000 characters).' };
  }
  return { data: { name, email, subject, message } };
}

async function saveToFirebase(record) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) return false;

  const apiKey = process.env.FIREBASE_API_KEY;
  const query = apiKey ? `?key=${encodeURIComponent(apiKey)}` : '';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/contact_messages${query}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        id: { stringValue: record.id },
        name: { stringValue: record.name },
        email: { stringValue: record.email },
        subject: { stringValue: record.subject },
        message: { stringValue: record.message },
        createdAt: { stringValue: record.createdAt },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Firebase Firestore responded with ${res.status}`);
  }
  return true;
}

async function saveToSupabase(record) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return false;

  const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_messages`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(record),
  });

  if (!res.ok) {
    throw new Error(`Supabase responded with ${res.status}`);
  }
  return true;
}

async function forwardEmail(record) {
  const formspree = process.env.FORMSPREE_ENDPOINT;
  if (formspree) {
    const res = await fetch(formspree, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(record),
    });
    if (res.ok) return 'formspree';
  }

  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3formsKey) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3formsKey,
        name: record.name,
        email: record.email,
        subject: `[Portfolio] ${record.subject}`,
        message: record.message,
      }),
    });
    if (res.ok) return 'web3forms';
  }

  return null;
}

async function saveToLocalJson(record) {
  const baseDir = process.env.VERCEL ? '/tmp' : join(process.cwd(), '.data');
  const filePath = join(baseDir, 'messages.json');
  await mkdir(dirname(filePath), { recursive: true });

  let existing = [];
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  existing.push(record);
  await writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
  return process.env.VERCEL ? 'vercel-tmp' : 'local-json';
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      service: 'portfolio-contact-api',
      configuredProviders: {
        firebase: Boolean(process.env.FIREBASE_PROJECT_ID),
        supabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
        formspree: Boolean(process.env.FORMSPREE_ENDPOINT),
        web3forms: Boolean(process.env.WEB3FORMS_ACCESS_KEY),
      },
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return res.status(400).json({ ok: false, error: err.message });
  }

  const { error, data } = validateSubmission(body);
  if (error) {
    return res.status(400).json({ ok: false, error });
  }

  const record = {
    id: randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  };

  const storedIn = [];
  try {
    if (await saveToFirebase(record)) storedIn.push('firebase');
    if (await saveToSupabase(record)) storedIn.push('supabase');
    if (storedIn.length === 0) {
      storedIn.push(await saveToLocalJson(record));
    }
    const emailForwarded = await forwardEmail(record);

    return res.status(201).json({
      ok: true,
      id: record.id,
      createdAt: record.createdAt,
      storedIn,
      emailForwarded,
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Database write failed. Please email anmolkapil438@gmail.com directly.',
      detail: err.message,
    });
  }
}
