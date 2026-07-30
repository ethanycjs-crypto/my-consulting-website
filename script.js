"use strict";

/* =========================
   找到網頁元素
========================= */

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const messageInput = document.querySelector("#message");
const consentInput = document.querySelector("#consent");
const formMessage = document.querySelector("#form-message");

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-navigation");
const navigationLinks = navigation.querySelectorAll("a");

/* =========================
   聯絡表單
========================= */

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  clearFormMessage();

  const userName = nameInput.value.trim();
  const userEmail = emailInput.value.trim();
  const userPhone = phoneInput.value.trim();
  const userMessage = messageInput.value.trim();

  if (userName === "") {
    showError("請輸入姓名。");
    nameInput.focus();
    return;
  }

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

  if (userMessage === "") {
    showError("請輸入留言內容。");
    messageInput.focus();
    return;
  }

  if (!consentInput.checked) {
    showError("請勾選同意使用資料。");
    consentInput.focus();
    return;
  }

  const displayedPhone =
    userPhone === "" ? "未提供" : userPhone;

  const subject = encodeURIComponent(
    "網站聯絡：" + userName
  );

  const body = encodeURIComponent(
    "姓名：" + userName + "\n" +
    "電子郵件：" + userEmail + "\n" +
    "電話：" + displayedPhone + "\n\n" +
    "留言內容：\n" + userMessage
  );

  showSuccess(
    "資料檢查完成，正在開啟電子郵件程式。"
  );

  window.location.href =
    "mailto:service@eiwc.net" +
    "?subject=" + subject +
    "&body=" + body;
});

function clearFormMessage() {
  formMessage.textContent = "";
  formMessage.classList.remove("success", "error");
}

function showError(message) {
  formMessage.textContent = message;
  formMessage.classList.remove("success");
  formMessage.classList.add("error");
}

function showSuccess(message) {
  formMessage.textContent = message;
  formMessage.classList.remove("error");
  formMessage.classList.add("success");
}

/* =========================
   手機版選單
========================= */

function setMenuState(isOpen) {
  navigation.classList.toggle("is-open", isOpen);

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  if (isOpen) {
    menuButton.textContent = "✕";
    menuButton.setAttribute("aria-label", "關閉選單");
  } else {
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "開啟選單");
  }
}

menuButton.addEventListener("click", function () {
  const isOpen =
    menuButton.getAttribute("aria-expanded") === "true";

  setMenuState(!isOpen);
});

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setMenuState(false);
  });
});

/* 按 Esc 關閉手機選單 */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

/* 回到電腦版時自動關閉手機選單 */

window.addEventListener("resize", function () {
  if (window.innerWidth > 700) {
    setMenuState(false);
  }
});