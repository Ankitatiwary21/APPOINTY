import fs from 'fs';

const API = 'http://localhost:5000';

const run = async () => {
  try {
    const token = fs.readFileSync(new URL('./token.txt', import.meta.url), 'utf8').trim();
    const payload = { title: 'E2E Auth Item', type: 'note', text: 'Created with auth token' };

    const res = await fetch(`${API}/api/content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log('Create content response:', data);
  } catch (err) {
    console.error('Error creating content:', err);
    process.exit(1);
  }
};

run();
