import fs from 'fs';

const API = 'http://localhost:5000';

const run = async () => {
  try {
    const lr = JSON.parse(fs.readFileSync(new URL('./loginResp.json', import.meta.url), 'utf8'));
    const userId = lr.user.id;
    const res = await fetch(`${API}/api/content?userId=${userId}`);
    const data = await res.json();
    console.log('List for user:', data);
  } catch (err) {
    console.error('Error listing content:', err);
    process.exit(1);
  }
};

run();
