const SUPABASE_URL = 'https://zrwvwbtareuvwecrcgwd.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpyd3Z3YnRhcmV1dndlY3JjZ3dkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NDUyNjgsImV4cCI6MjA5MzAyMTI2OH0.WhgboLNv-P7tOsNreyP1BHFLIWDmhDna9nI44pDUxgA';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/submissions?select=*&order=submitted_at.desc`, {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY }
    });
    if (!r.ok) return res.status(r.status).json({ error: await r.text() });
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message, code: e.code, cause: String(e.cause) });
  }
}
