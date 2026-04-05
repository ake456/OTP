const inputs = document.querySelectorAll(".otp-inputs input");

// التنقل التلقائي بين الخانات
inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && input.value === "" && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

// التحقق
function verifyOTP() {
  let otp = "";
  inputs.forEach(input => otp += input.value);

  if (otp.length === 4) {
    alert("OTP Entered: " + otp);
  } else {
    alert("Please enter full OTP");
  }
}
let timeLeft = 30;
const timerEl = document.getElementById("timer");
const resendBtn = document.getElementById("resendBtn");

const countdown = setInterval(() => {
  timeLeft--;
  timerEl.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(countdown);
    timerEl.textContent = "0";
    resendBtn.disabled = false;
    resendBtn.classList.add("active");
    resendBtn.style.cursor = "pointer";
  }
}, 1000);

// إعادة الإرسال
function resendOTP() {
  alert("OTP Resent!");

  // إعادة تشغيل العداد
  timeLeft = 30;
  resendBtn.disabled = true;
  resendBtn.classList.remove("active");

  const newCountdown = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(newCountdown);
      resendBtn.disabled = false;
      resendBtn.classList.add("active");
    }
  }, 1000);
}