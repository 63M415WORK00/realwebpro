const $ = (s) => document.querySelector(s);

const form = $("#regForm");
const successMsg = $("#successMsg");

const username = $("#username");
const email = $("#email");
const phone = $("#phone");
const password = $("#password");
const confirmPw = $("#confirm");

const usernameErr = $("#usernameErr");
const emailErr = $("#emailErr");
const phoneErr = $("#phoneErr");
const passwordErr = $("#passwordErr");
const confirmErr = $("#confirmErr");


function setError(input, errEl, msg) {
  input.classList.add("invalid");
  input.classList.remove("valid");
  errEl.textContent = msg;
}

function setValid(input, errEl) {
  input.classList.remove("invalid");
  input.classList.add("valid");
  errEl.textContent = "";
}

function validateUsername() {
  const v = username.value.trim();
  if (v.length < 5) {
    setError(username, usernameErr, "ต้องไม่น้อยกว่า 5 ตัวอักษร");
    return false;
  }
  setValid(username, usernameErr);
  return true;
}

function validateEmail() {
  const v = email.value.trim();

  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!re.test(v)) {
    setError(email, emailErr, "ต้องเป็นรูปแบบอีเมลที่ถูกต้อง");
    return false;
  }
  setValid(email, emailErr);
  return true;
}

function validatePhone() {
  const v = phone.value.trim();


  const re = /^\d{10}$/;

  if (!re.test(v)) {
    setError(phone, phoneErr, "ต้องเป็นตัวเลขและยาว 10 หลัก");
    return false;
  }
  setValid(phone, phoneErr);
  return true;
}

function validatePassword() {
  const v = password.value;


  const lenOK = v.length >= 8;
  const upperOK = /[A-Z]/.test(v);
  const lowerOK = /[a-z]/.test(v);
  const numOK = /[0-9]/.test(v);
  const specialOK = /[^A-Za-z0-9]/.test(v);

  if (!(lenOK && upperOK && lowerOK && numOK && specialOK)) {
    setError(
      password,
      passwordErr,
      "ต้องไม่ต่ำกว่า 8 ตัวอักษรและต้องมีตัวอักษรพิมพ์ใหญ่ ตัวอักษรพิมพ์เล็ก ตัวเลข และอักขระพิเศษอย่างน้อยอย่างละ 1 ตัว"
    );
    return false;
  }

  setValid(password, passwordErr);
  return true;
}

function validateConfirm() {
  const v = confirmPw.value;
  if (v !== password.value || v.length === 0) {
    setError(confirmPw, confirmErr, "ต้องตรงกับรหัสผ่าน");
    return false;
  }
  setValid(confirmPw, confirmErr);
  return true;
}


username.addEventListener("input", () => { validateUsername(); successMsg.textContent = ""; });
email.addEventListener("input", () => { validateEmail(); successMsg.textContent = ""; });
phone.addEventListener("input", () => { validatePhone(); successMsg.textContent = ""; });
password.addEventListener("input", () => { validatePassword(); validateConfirm(); successMsg.textContent = ""; });
confirmPw.addEventListener("input", () => { validateConfirm(); successMsg.textContent = ""; });


phone.addEventListener("keypress", (e) => {
  const isDigit = e.key >= "0" && e.key <= "9";
  if (!isDigit) e.preventDefault();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "";

  const ok =
    validateUsername() &
    validateEmail() &
    validatePhone() &
    validatePassword() &
    validateConfirm();

  if (ok) {
    successMsg.textContent = "Success";
    
  }
});
