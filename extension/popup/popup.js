const status = document.getElementById('status');
const result = document.getElementById('result');
const testBtn = document.getElementById('testBtn');

testBtn.addEventListener('click', async () => {
  status.innerText = 'Testing...';
  try {
    const resp = await fetch('http://localhost:8000/');
    const data = await resp.json();
    status.innerText = 'Backend OK';
    result.innerText = JSON.stringify(data);
  } catch (err) {
    status.innerText = 'Backend Offline';
    result.innerText = err.message;
  }
});