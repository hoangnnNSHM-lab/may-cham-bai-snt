const SUPABASE_URL = 'https://zrwvwbtareuvwecrcgwd.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpyd3Z3YnRhcmV1dndlY3JjZ3dkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NDUyNjgsImV4cCI6MjA5MzAyMTI2OH0.WhgboLNv-P7tOsNreyP1BHFLIWDmhDna9nI44pDUxgA';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(req.body)
    });
    res.status(r.ok ? 200 : 500).json({ ok: r.ok });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
