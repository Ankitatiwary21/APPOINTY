// Use global fetch available in Node 18+
const API = 'http://localhost:5000';

const run = async () => {
  try {
    console.log('1) Registering test user...');
    let res = await fetch(`${API}/api/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Runner', email: 'testrunner+1@local', password: 'runnerpass' }),
    });
    const reg = await res.json().catch(() => ({}));
    console.log('Register response:', reg);

    console.log('\n2) Logging in...');
    res = await fetch(`${API}/api/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'testrunner+1@local', password: 'runnerpass' }),
    });
    const login = await res.json();
    console.log('Login response:', login);

    const token = login.token;
    if (!token) {
      console.error('No token returned, aborting further tests.');
      process.exit(1);
    }

    console.log('\n3) Creating content with token...');
    res = await fetch(`${API}/api/content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title: 'Automated Test Item', type: 'note', text: 'Created by test runner' }),
    });
    const created = await res.json();
    console.log('Create response:', created);

    console.log('\n4) Fetching content for user via query param...');
    const userId = login.user.id;
    res = await fetch(`${API}/api/content?userId=${userId}`);
    const list = await res.json();
    console.log('List response:', list);

    console.log('\n5) Fetching frontend index...');
    res = await fetch('http://localhost:5173/');
    const indexText = await res.text();
    console.log('Frontend index length:', indexText.length);

    process.exit(0);
  } catch (err) {
    console.error('Test runner error:', err);
    process.exit(1);
  }
};

run();
