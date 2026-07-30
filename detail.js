"use strict";

const detailPages = {
  "real-estate-investment": {
    category: "專業投資顧問",
    title: "不動產投資顧問",
    english: "Real Estate Investment Consultant",
    image: "../images/Real%20estate%20consultant.png",
    imageAlt: "不動產投資顧問與客戶討論投資規劃",
    introduction: [
      "選擇合適的不動產投資，需要同時了解市場趨勢、區域發展、資金配置與可能風險。我們會依照客戶的目標與條件，提供清楚且容易理解的專業建議。",
      "無論是第一次接觸不動產，或是希望調整既有投資組合，我們都能協助整理資訊、比較方案，並規劃較合適的投資方向。"
    ],
    highlights: [
      "市場趨勢與區域發展分析",
      "投資目標與資金配置討論",
      "投資機會及風險評估",
      "依照個人需求提供顧問建議"
    ]
  },
  "entrepreneurship-consulting": {
    category: "專業投資顧問",
    title: "創業諮詢",
    english: "Entrepreneurship Consulting",
    image: "../images/favicon.png",
    imageAlt: "易創智匯創業諮詢",
    introduction: [
      "創業除了好點子，也需要了解目標客群、商業模式、成本與市場進入方式。我們會從目前的想法開始，協助創業者逐步整理可執行的計畫。",
      "諮詢內容可包含商業計畫、品牌定位、資源安排與行銷方向，幫助創業者提早發現問題、降低嘗試成本，讓創業方向更加清楚。"
    ],
    highlights: [
      "商業模式與目標客群整理",
      "創業計畫及執行步驟規劃",
      "品牌定位與市場進入建議",
      "成本、資源與可能風險討論"
    ]
  },
  "digital-marketing-integration": {
    category: "專業投資顧問",
    title: "數位行銷整合",
    english: "Digital Marketing Integration",
    image: "../images/product-marketing.png",
    imageAlt: "數位行銷整合與成效分析",
    introduction: [
      "數位行銷整合會把網站、社群媒體、內容製作與廣告推廣放在同一套策略中，讓品牌傳達一致的訊息，並更有效地接觸目標顧客。",
      "我們會先了解品牌現況與商業目標，再安排適合的內容、平台與推廣方式，並透過數據觀察成效，持續調整行銷方向。"
    ],
    highlights: [
      "品牌與目標客群分析",
      "網站、社群與內容策略整合",
      "數位廣告與推廣方向規劃",
      "成效追蹤與策略調整"
    ]
  },
  "ai-digital-creation": {
    category: "專業投資顧問",
    title: "AI 數位創作",
    english: "AI Digital Creation",
    image: "../images/AI%20Digital%20Human.png",
    imageAlt: "AI 數位內容與短影音創作",
    introduction: [
      "AI 工具能協助產生文字、圖片、聲音與影片，縮短內容製作時間。我們會依照品牌需求選擇合適工具，建立可重複使用的創作流程。",
      "服務可運用於社群內容、行銷素材、短影音與數據整理，並保留人工檢查與品牌調整，讓產出兼顧效率、品質與一致性。"
    ],
    highlights: [
      "AI 文字與圖片內容製作",
      "AI 數字人及短影音應用",
      "品牌內容流程與模板建立",
      "工具教學與實際操作建議"
    ]
  },
  "parking-management-system": {
    category: "服務項目與產品",
    title: "停車場管理系統",
    english: "Parking Management System",
    image: "../images/product-parking.png",
    imageAlt: "智慧停車場管理系統",
    introduction: [
      "停車場管理系統運用雲端監控、車牌辨識與數據記錄，協助管理人員掌握車輛進出及停放情況，減少繁瑣的人工處理工作。",
      "系統可依照場地需求規劃無柵欄、無自動繳費機的信任停車模式，改善車流與等候時間，同時提升營運效率及安全管理能力。"
    ],
    highlights: [
      "車牌辨識與進出紀錄",
      "雲端監控及即時資訊",
      "降低設備與人力管理成本",
      "提升駕駛者停車體驗"
    ]
  },
  "ai-parking": {
    category: "服務項目與產品",
    title: "AI大智匯停車場停車服務",
    english: "AI Parking Service",
    image: "../images/AI%20parking.png",
    imageAlt: "AI大智匯智慧停車場停車服務",
    introduction: [
      "AI 大智匯停車服務運用智慧辨識與即時監控，協助駕駛者快速找到合適的停車位置，並讓停車場管理流程更加順暢。",
      "無管制信任停車模式能降低傳統設備與人力需求，系統也可即時掌握場內狀況，協助管理者提升效率，讓使用者享有方便且安心的停車體驗。"
    ],
    highlights: [
      "智慧停車位置與車流管理",
      "無柵欄信任停車服務",
      "即時監控與安全管理",
      "停車問題諮詢與服務支援"
    ]
  },
  "digital-marketing-promotion": {
    category: "服務項目與產品",
    title: "數位行銷推廣",
    english: "Digital Marketing Promotion",
    image: "../images/product-marketing.png",
    imageAlt: "數位行銷推廣服務",
    introduction: [
      "數位行銷推廣透過網站、搜尋、社群媒體與內容行銷，協助品牌增加曝光，並將資訊傳達給較有可能需要服務的顧客。",
      "我們會依照品牌預算與目標安排推廣方式，從內容規劃到成效觀察建立完整流程，讓每一次行銷活動都有清楚的目的。"
    ],
    highlights: [
      "社群媒體內容與活動規劃",
      "品牌曝光及顧客溝通",
      "網站與搜尋行銷建議",
      "推廣數據及成效觀察"
    ]
  },
  "ai-entrepreneurship": {
    category: "服務項目與產品",
    title: "AI 創業變現教學",
    english: "AI Entrepreneurship Training",
    image: "../images/favicon.png",
    imageAlt: "AI 創業變現教學",
    introduction: [
      "AI 創業變現教學協助學員了解人工智慧工具如何運用在內容、生產流程、顧客服務與行銷工作中，藉此提高效率並降低重複工作的成本。",
      "課程會從實際需求出發，帶領學員整理可提供的產品或服務，建立執行流程，並學習分析市場與目標客群，讓創業想法更容易開始。"
    ],
    highlights: [
      "常用 AI 工具入門操作",
      "產品、服務與商業模式設計",
      "AI 內容及行銷流程建立",
      "降低成本與提高工作效率"
    ]
  },
  "ai-digital-human": {
    category: "服務項目與產品",
    title: "AI數字人短影音製作",
    english: "AI Digital Human Video Production",
    image: "../images/AI%20Digital%20Human.png",
    imageAlt: "AI數字人短影音製作服務",
    introduction: [
      "AI 數字人能以虛擬人物、語音與影像快速製作短影音，讓沒有攝影或表演經驗的使用者，也能建立穩定的影音內容。",
      "我們可協助規劃腳本、數字人呈現方式、字幕與影音素材，並依照品牌與目標客群調整內容，提升製作效率與訊息一致性。"
    ],
    highlights: [
      "AI 數字人角色與語音呈現",
      "短影音腳本及內容規劃",
      "字幕、音樂與畫面整合",
      "品牌短影音批次製作"
    ]
  },
  "real-estate-transactions": {
    category: "服務項目與產品",
    title: "不動產買賣",
    english: "Real Estate Transactions",
    image: "../images/Real%20estate%20transactions.png",
    imageAlt: "不動產買賣合約與專業服務",
    introduction: [
      "不動產買賣涉及價格、產權、合約與交易流程等多項重要資訊。我們會先了解客戶需求，協助整理條件並說明交易中需要注意的事項。",
      "無論是購屋、出售或投資型不動產，都可透過市場資訊與專業協助減少資訊落差，讓每個交易階段更清楚、更安心。"
    ],
    highlights: [
      "買方與賣方需求整理",
      "市場行情與物件條件分析",
      "交易流程及重要事項說明",
      "不動產投資買賣諮詢"
    ]
  },
  "real-estate-consultant": {
    category: "服務項目與產品",
    title: "不動產顧問",
    english: "Real Estate Consultant",
    image: "../images/Real%20estate%20consultant.png",
    imageAlt: "不動產顧問提供專業建議",
    introduction: [
      "不動產顧問服務協助客戶在複雜的市場資訊中整理方向，從區域趨勢、物件條件、交易風險到資金安排，提供較完整的判斷依據。",
      "服務可依照首次購屋、換屋、出售或投資等不同需求進行討論，協助客戶釐清問題、比較方案，做出更合適的規劃。"
    ],
    highlights: [
      "不動產市場及區域分析",
      "購屋、換屋與投資諮詢",
      "物件條件與可能風險評估",
      "依客戶需求提供規劃建議"
    ]
  }
};

const pageId = document.body.dataset.detailId;
const pageData = detailPages[pageId];

if (!pageData) {
  document.title = "找不到頁面｜易創智匯";
  document.body.innerHTML = `
    <main class="detail-not-found">
      <h1>找不到這個詳細頁面</h1>
      <p>網址可能不正確，請返回首頁重新選擇服務。</p>
      <a class="button" href="../index.html">返回首頁</a>
    </main>
  `;
} else {
  document.title = `${pageData.title}｜易創智匯`;

  const highlights = pageData.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  const paragraphs = pageData.introduction
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  document.body.innerHTML = `
    <header class="detail-header">
      <a class="detail-logo" href="../index.html" aria-label="返回易創智匯首頁">
        <img src="../images/favicon.png" alt="易創國際投資顧問股份有限公司 Logo">
        <span>易創國際投資顧問股份有限公司</span>
      </a>

      <a class="detail-home-link" href="../index.html">返回首頁</a>
    </header>

    <main>
      <section class="detail-hero">
        <div class="detail-hero-inner">
          <div class="detail-hero-copy">
            <p class="section-label">${pageData.category}</p>
            <h1>${pageData.title}</h1>
            <p class="detail-english">${pageData.english}</p>
            <p>專業團隊依照您的實際需求，提供清楚、實用且可執行的服務方案。</p>
            <a class="button" href="../index.html#contact">立即諮詢</a>
          </div>

          <img
            class="detail-hero-image"
            src="${pageData.image}"
            alt="${pageData.imageAlt}"
          >
        </div>
      </section>

      <section class="detail-content">
        <div class="detail-description">
          <p class="section-label">SERVICE INTRODUCTION</p>
          <h2>服務介紹</h2>
          ${paragraphs}
        </div>

        <aside class="detail-highlights">
          <h2>服務重點</h2>
          <ul>${highlights}</ul>
        </aside>
      </section>

      <section class="detail-cta">
        <p class="section-label">LET'S TALK</p>
        <h2>想進一步了解這項服務嗎？</h2>
        <p>歡迎與我們聯絡，我們會依照您的需求提供說明。</p>
        <div class="detail-actions">
          <a class="button" href="../index.html#contact">聯絡我們</a>
          <a class="detail-phone" href="tel:+886966435316">+886-966-435-316</a>
        </div>
      </section>
    </main>

    <footer class="detail-footer">
      <p>© 2026 易創國際投資顧問股份有限公司。版權所有。</p>
    </footer>
  `;
}
