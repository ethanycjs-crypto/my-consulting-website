// 找到表單和各個欄位
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const consentInput = document.querySelector("#consent");
const formMessage = document.querySelector("#form-message");

// 等待使用者送出表單
contactForm.addEventListener("submit", function (event) {
  // 阻止網頁重新整理
  event.preventDefault();

  // 移除上一次的訊息顏色
  formMessage.classList.remove("success", "error");

  // 取得輸入的內容
  const userName = nameInput.value.trim();
  const userEmail = emailInput.value.trim();
  const userMessage = messageInput.value.trim();

  // 檢查姓名
  if (userName === "") {
    showError("請輸入姓名。");
    nameInput.focus();
    return;
  }

  // 檢查電子郵件
  if (userEmail === "") {
    showError("請輸入電子郵件。");
    emailInput.focus();
    return;
  }

  if (!emailInput.checkValidity()) {
    showError("電子郵件格式不正確。");
    emailInput.focus();
    return;
  }

  // 檢查留言
  if (userMessage === "") {
    showError("請輸入留言內容。");
    messageInput.focus();
    return;
  }

  // 檢查同意選項
  if (!consentInput.checked) {
    showError("請勾選同意使用資料。");
    consentInput.focus();
    return;
  }

  // 顯示成功訊息
  formMessage.textContent =
    "謝謝 " + userName + "，你的訊息已完成檢查！";

  formMessage.classList.add("success");

  // 清空表單
  contactForm.reset();
});

// 顯示錯誤訊息
function showError(message) {
  formMessage.textContent = message;
  formMessage.classList.add("error");
}
// 找到手機選單按鈕和導覽列
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-navigation");
const navigationLinks = navigation.querySelectorAll("a");

// 點擊按鈕時，開啟或關閉選單
menuButton.addEventListener("click", function () {
  const isOpen = navigation.classList.toggle("is-open");

  menuButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    menuButton.textContent = "✕";
  } else {
    menuButton.textContent = "☰";
  }
});

// 點擊連結後關閉選單
navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});