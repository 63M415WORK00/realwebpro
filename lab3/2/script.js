const digits = document.querySelectorAll(".digit");
const toggleBtn = document.getElementById("toggleBtn");

let timerId = null;

function rand0to9() {
  return Math.floor(Math.random() * 10); // 0-9
}

function renderRandom6Digits() {
  digits.forEach(img => {
    const n = rand0to9();
    img.src = `img/${n}.png`;
    img.alt = String(n);
  });
}

function startRolling() {
  // สุ่มทันที 1 ครั้งก่อน
  renderRandom6Digits();

  // แล้วสุ่มไปเรื่อย ๆ
  timerId = setInterval(renderRandom6Digits, 150); // ปรับความเร็วได้
  toggleBtn.textContent = "หยุด";
}

function stopRolling() {
  clearInterval(timerId);
  timerId = null;
  toggleBtn.textContent = "สร้าง";
}

toggleBtn.addEventListener("click", () => {
  if (timerId === null) startRolling();
  else stopRolling();
});
