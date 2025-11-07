export async function generateReply(subject, email) {
  const resp = await fetch('http://localhost:8000/generate-reply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, email })
  });
  return resp.json();
}