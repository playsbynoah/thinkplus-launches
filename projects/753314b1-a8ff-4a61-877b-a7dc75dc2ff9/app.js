const storageKey = 'missionCount';
function loadCount() {
  return parseInt(localStorage.getItem(storageKey) || '0', 10);
}
function saveCount(val) {
  localStorage.setItem(storageKey, val);
}
function updateDisplay() {
  document.getElementById('count').textContent = count;
}
let count = loadCount();
updateDisplay();
document.getElementById('launchBtn').addEventListener('click', () => {
  count++;
  saveCount(count);
  updateDisplay();
});
document.getElementById('resetBtn').addEventListener('click', () => {
  count = 0;
  saveCount(count);
  updateDisplay();
});