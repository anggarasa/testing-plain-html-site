const button = document.getElementById('ping-btn');
const status = document.getElementById('status');
let clicks = 0;

if (button && status) {
  button.addEventListener('click', () => {
    clicks += 1;
    status.textContent = `JS aktif · Klik #${clicks} pada ${new Date().toLocaleTimeString()}`;
  });
}
