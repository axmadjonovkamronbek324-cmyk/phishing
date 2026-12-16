/**
 * ==========================================================================
 * NASIYA PRO — Smart Nasiya Daftari & Hisob-kitob Tizimi
 * ==========================================================================
 */

const STORAGE_KEY = "nasiya_pro_fintech_v2";

// Sound Synthesizer via Web Audio API (Zero external audio files required)
class SoundFX {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  playPayment() {
    if (!state.settings.sound) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // High-pitched pleasant dual chime (like cash register or bell)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = "sine";
      osc2.type = "triangle";

      osc1.frequency.setValueAtTime(587.33, now); // D5
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
      osc2.frequency.setValueAtTime(880, now);
      osc2.frequency.exponentialRampToValueAtTime(1174.66, now + 0.2); // D6

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch (e) {
      // Audio might be blocked by browser policy until gesture
    }
  }
  playCredit() {
    if (!state.settings.sound) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.2);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }
  playClick() {
    if (!state.settings.sound) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }
}
const sound = new SoundFX();

// Demo Seed Data (Realistic Uzbek business context)
function getSampleData() {
  const c1 = "cust-" + Math.random().toString(36).substr(2, 9);
  const c2 = "cust-" + Math.random().toString(36).substr(2, 9);
  const c3 = "cust-" + Math.random().toString(36).substr(2, 9);
  const c4 = "cust-" + Math.random().toString(36).substr(2, 9);
  const c5 = "cust-" + Math.random().toString(36).substr(2, 9);
  
  const todayDate = new Date();
  const dOverdue = new Date(Date.now() - 5 * 86400000).toISOString().slice(0, 10);
  const dToday = todayDate.toISOString().slice(0, 10);
  const dFuture = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const dPast = new Date(Date.now() - 15 * 86400000).toISOString().slice(0, 10);

  return {
    shop: {
      name: "Baraka Savdo Markazi",
      phone: "+998 90 777-88-99",
      address: "Toshkent sh., Chilonzor 9-mavze",
      currency: "so‘m",
      footerNote: "Xaridingiz uchun rahmat! Baraka toping."
    },
    customers: [
      { id: c1, name: "Rustam Zokirov", phone: "+998901234567", note: "Doimiy qo‘shni, oziq-ovqat", address: "12-uy, 4-xonadon", createdAt: new Date(Date.now() - 30 * 86400000).toISOString() },
      { id: c2, name: "Dilshod Alimov", phone: "+998934567890", note: "Qurilish ustalari brigadiri", address: "Sebzor mavzesi", createdAt: new Date(Date.now() - 20 * 86400000).toISOString() },
      { id: c3, name: "Malika Karimova", phone: "+998977890123", note: "Bolalar kiyimlari do‘koni egasi", address: "Qo‘yliq 4", createdAt: new Date(Date.now() - 15 * 86400000).toISOString() },
      { id: c4, name: "Jamshid Ergashev", phone: "+998992345678", note: "Avtomoyka servis", address: "Sergeli 7", createdAt: new Date(Date.now() - 10 * 86400000).toISOString() },
      { id: c5, name: "Gulnoza Rahimova", phone: "+998913456789", note: "Kosmetika va ro‘zg‘or mollari", address: "Yunusobod 11", createdAt: new Date(Date.now() - 5 * 86400000).toISOString() }
    ],
    transactions: [
      { id: "tx-1", customerId: c1, type: "credit", amount: 480000, description: "Un, yog‘ va shakar 2 qop", dueDate: dOverdue, createdAt: new Date(Date.now() - 12 * 86400000).toISOString() },
      { id: "tx-2", customerId: c1, type: "payment", amount: 200000, description: "Qisman naqd to‘lov", createdAt: new Date(Date.now() - 6 * 86400000).toISOString() },
      { id: "tx-3", customerId: c2, type: "credit", amount: 1250000, description: "Profil quvur va sement", dueDate: dToday, createdAt: new Date(Date.now() - 8 * 86400000).toISOString() },
      { id: "tx-4", customerId: c3, type: "credit", amount: 620000, description: "Pardoz buyumlari va sochiqlar", dueDate: dFuture, createdAt: new Date(Date.now() - 3 * 86400000).toISOString() },
      { id: "tx-5", customerId: c3, type: "payment", amount: 300000, description: "Plastik karta orqali to‘lov", createdAt: new Date(Date.now() - 1 * 86400000).toISOString() },
      { id: "tx-6", customerId: c4, type: "credit", amount: 850000, description: "Avto ehtiyot qismlar va moy", dueDate: dFuture, createdAt: new Date(Date.now() - 4 * 86400000).toISOString() },
      { id: "tx-7", customerId: c5, type: "credit", amount: 190000, description: "Ro‘zg‘or kimyosi", dueDate: dFuture, createdAt: new Date().toISOString() },
      { id: "tx-8", customerId: c5, type: "payment", amount: 190000, description: "To‘liq to‘landi (Click)", createdAt: new Date().toISOString() }
    ],
    settings: {
      lang: "latin",
      theme: "light",
      sound: true
    }
  };
}

// Global State
let state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
if (!state || !state.customers || state.customers.length === 0) {
  state = getSampleData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
if (!state.settings) state.settings = { lang: "latin", theme: "light", sound: true };
if (!state.settings.lang) state.settings.lang = "latin";
if (!state.settings.theme) state.settings.theme = "light";
if (state.settings.sound === undefined) state.settings.sound = true;
if (!state.shop) state.shop = { name: "Baraka Savdo Markazi", phone: "", address: "", currency: "so‘m", footerNote: "" };
if (!state.customers) state.customers = [];
if (!state.transactions) state.transactions = [];

// Translations / i18n
const t = {
  latin: {
    appName: "Nasiya Pro",
    tagline: "Smart Nasiya Daftari",
    dashboard: "Bosh sahifa",
    customers: "Mijozlar",
    debts: "Qarzlar & Muddatlar",
    analytics: "Statistika",
    settings: "Sozlamalar",
    totalDebt: "Jami Qarz Qoldig‘i",
    todayPaid: "Bugun Qaytgan To‘lov",
    overdue: "Muddati O‘tgan Qarz",
    customersCount: "Faol Mijozlar",
    recoveryRate: "Qaytish Ko‘rsatkichi",
    addCustomer: "Yangi Mijoz Qo‘shish",
    giveCredit: "Qarz Berish",
    takePayment: "To‘lov Qabul Qilish",
    printReceipt: "Kassa Cheki",
    searchPlaceholder: "Ism yoki telefon orqali tezkor qidiruv...",
    filterAll: "Barchasi",
    filterInDebt: "Qarzdorlar",
    filterSettled: "Yopilganlar (0 qarz)",
    filterOverdue: "Muddati o‘tgan",
    name: "Mijoz Ismi",
    phone: "Telefon raqami",
    address: "Manzil / Joylashuv",
    note: "Qo‘shimcha Izoh",
    balance: "Qoldiq Nasiya",
    status: "Holati",
    actions: "Amallar",
    history: "Tarix & Profil",
    save: "Saqlash",
    cancel: "Bekor qilish",
    close: "Yopish",
    amount: "Summa (so‘m)",
    product: "Mahsulot / Xizmat turi",
    dueDate: "To‘lash Muddati",
    saveCredit: "Qarzni Saqlash",
    savePayment: "To‘lovni Qayd Etish",
    noData: "Hech qanday ma’lumot topilmadi",
    payment: "To‘lov",
    credit: "Qarz berildi",
    daysOverdue: "kun kechikkan",
    dueToday: "Bugun to‘lanadi",
    future: "Muddat kelmagan",
    overdueLabel: "Kechikkan",
    sendReminder: "Eslatma Yuborish",
    telegram: "Telegram",
    call: "Qo‘ng‘iroq",
    sms: "SMS",
    receipt: "Chek",
    exportExcel: "Excel (CSV) yuklash",
    backupData: "Zaxira nusxani yuklash (JSON)",
    restoreData: "Zaxirani tiklash (JSON)",
    demoReset: "Tozalash va boshlang‘ich holat",
    themeToggle: "Rejimni almashtirish",
    shopName: "Do‘kon / Biznes nomi",
    shopPhone: "Do‘kon telefoni",
    shopAddress: "Do‘kon manzili",
    receiptFooter: "Chek ostidagi tilak",
    soundFX: "Ovozli signallar",
    language: "Tizim tili",
    recentTransactions: "So‘nggi Amallar Lentasi",
    topDebtors: "Eng Katta Qarz Qoldiqlari",
    totalTurnover: "Jami Aylanma",
    copied: "Nusxalandi!",
    selectCustomer: "Mijozni tanlang",
    invalidAmount: "Iltimos, to‘g‘ri summa kiriting!",
    paymentExceeds: "To‘lov summasi mijozning qarzidan ortiq bo‘lishi mumkin emas!",
    confirmDelete: "Haqiqatan ham bu mijozni o‘chirmoqchimisiz? Barcha tarixi o‘chib ketadi!",
    customerSaved: "Mijoz muvaffaqiyatli saqlandi!",
    txSaved: "Amal muvaffaqiyatli qayd etildi!"
  },
  cyrillic: {
    appName: "Насия Про",
    tagline: "Смарт Насия Дафтари",
    dashboard: "Бош саҳифа",
    customers: "Мижозлар",
    debts: "Қарзлар & Муддатлар",
    analytics: "Статистика",
    settings: "Созламалар",
    totalDebt: "Жами Қарз Қолдиғи",
    todayPaid: "Бугун Қайтган Тўлов",
    overdue: "Муддати Ўтган Қарз",
    customersCount: "Фаол Мижозлар",
    recoveryRate: "Қайтиш Кўрсаткичи",
    addCustomer: "Янги Мижоз Қўшиш",
    giveCredit: "Қарз Бериш",
    takePayment: "Тўлов Қабул Қилиш",
    printReceipt: "Касса Чеки",
    searchPlaceholder: "Исм ёки телефон орқали тезкор қидирув...",
    filterAll: "Барчаси",
    filterInDebt: "Қарздорлар",
    filterSettled: "Ёпилганлар (0 қарз)",
    filterOverdue: "Муддати ўтган",
    name: "Мижоз Исми",
    phone: "Телефон рақами",
    address: "Манзил / Жойлашув",
    note: "Қўшимча Изоҳ",
    balance: "Қолдиқ Насия",
    status: "Ҳолати",
    actions: "Амаллар",
    history: "Тарих & Профиль",
    save: "Сақлаш",
    cancel: "Бекор қилиш",
    close: "Ёпиш",
    amount: "Сумма (сўм)",
    product: "Маҳсулот / Хизмат тури",
    dueDate: "Тўлаш Муддати",
    saveCredit: "Қарзни Сақлаш",
    savePayment: "Тўловни Қайд Этиш",
    noData: "Ҳеч қандай маълумот топилмади",
    payment: "Тўлов",
    credit: "Қарз берилди",
    daysOverdue: "кун кечиккан",
    dueToday: "Бугун тўланади",
    future: "Муддат келмаган",
    overdueLabel: "Кечиккан",
    sendReminder: "Эслатма Юбориш",
    telegram: "Телеграм",
    call: "Қўнғироқ",
    sms: "SMS",
    receipt: "Чек",
    exportExcel: "Excel (CSV) юклаш",
    backupData: "Захира нусхани юклаш (JSON)",
    restoreData: "Захирани тиклаш (JSON)",
    demoReset: "Тозалаш ва бошланғич ҳолат",
    themeToggle: "Режимни алмаштириш",
    shopName: "Дўкон / Бизнес номи",
    shopPhone: "Дўкон телефони",
    shopAddress: "Дўкон манзили",
    receiptFooter: "Чек остидаги тилак",
    soundFX: "Овозли сигналлар",
    language: "Тизим тили",
    recentTransactions: "Сўнгги Амаллар Лентаси",
    topDebtors: "Энг Катта Қарз Қолдиқлари",
    totalTurnover: "Жами Айланма",
    copied: "Нусхаланди!",
    selectCustomer: "Мижозни танланг",
    invalidAmount: "Илтимос, тўғри сумма киритинг!",
    paymentExceeds: "Тўлов суммаси мижознинг қарзидан ортиқ бўлиши мумкин эмас!",
    confirmDelete: "Ҳақиқатан ҳам бу мижозни ўчирмоқчимисиз?",
    customerSaved: "Мижоз муваффақиятли сақланди!",
    txSaved: "Амал муваффақиятли қайд этилди!"
  },
  russian: {
    appName: "Nasiya Pro",
    tagline: "Умная Долговая Книга",
    dashboard: "Главная",
    customers: "Клиенты",
    debts: "Долги & Сроки",
    analytics: "Аналитика",
    settings: "Настройки",
    totalDebt: "Общий остаток долга",
    todayPaid: "Возвращено сегодня",
    overdue: "Просроченный долг",
    customersCount: "Клиентов",
    recoveryRate: "Процент возврата",
    addCustomer: "Добавить клиента",
    giveCredit: "Выдать в долг",
    takePayment: "Принять оплату",
    printReceipt: "Чек оплаты",
    searchPlaceholder: "Быстрый поиск по имени или телефону...",
    filterAll: "Все",
    filterInDebt: "С долгом",
    filterSettled: "Закрытые (0)",
    filterOverdue: "Просроченные",
    name: "Имя клиента",
    phone: "Номер телефона",
    address: "Адрес",
    note: "Примечание",
    balance: "Остаток долга",
    status: "Статус",
    actions: "Действия",
    history: "История & Профиль",
    save: "Сохранить",
    cancel: "Отмена",
    close: "Закрыть",
    amount: "Сумма (сум)",
    product: "Товар / Услуга",
    dueDate: "Срок оплаты",
    saveCredit: "Записать долг",
    savePayment: "Записать оплату",
    noData: "Данных нет",
    payment: "Оплата",
    credit: "В долг",
    daysOverdue: "дней просрочки",
    dueToday: "Срок сегодня",
    future: "В срок",
    overdueLabel: "Просрочено",
    sendReminder: "Напоминание",
    telegram: "Telegram",
    call: "Звонок",
    sms: "SMS",
    receipt: "Чек",
    exportExcel: "Экспорт в Excel (CSV)",
    backupData: "Скачать бэкап (JSON)",
    restoreData: "Восстановить бэкап (JSON)",
    demoReset: "Сброс данных",
    themeToggle: "Сменить тему",
    shopName: "Название магазина",
    shopPhone: "Телефон магазина",
    shopAddress: "Адрес магазина",
    receiptFooter: "Текст внизу чека",
    soundFX: "Звуковые эффекты",
    language: "Язык системы",
    recentTransactions: "Последние операции",
    topDebtors: "Крупные должники",
    totalTurnover: "Общий оборот",
    copied: "Скопировано!",
    selectCustomer: "Выберите клиента",
    invalidAmount: "Введите корректную сумму!",
    paymentExceeds: "Сумма оплаты превышает долг!",
    confirmDelete: "Вы уверены, что хотите удалить этого клиента?",
    customerSaved: "Клиент сохранен!",
    txSaved: "Операция сохранена!"
  }
};

let currentPage = "dashboard";
let currentCustomerFilter = "all";
let currentSearchQuery = "";
let currentDebtFilter = "all";

// Helper Functions
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix = "id") {
  return prefix + "-" + Math.random().toString(36).substr(2, 9);
}

function money(amount) {
  const n = Math.round(Number(amount) || 0);
  const formatted = new Intl.NumberFormat("uz-UZ").format(n);
  return formatted + " " + (state.shop.currency || "so‘m");
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function esc(str = "") {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]));
}

function getCustomer(id) {
  return state.customers.find(c => c.id === id);
}

function getCreditsFor(id) {
  return state.transactions.filter(x => x.customerId === id && x.type === "credit").reduce((a, b) => a + Number(b.amount || 0), 0);
}

function getPaymentsFor(id) {
  return state.transactions.filter(x => x.customerId === id && x.type === "payment").reduce((a, b) => a + Number(b.amount || 0), 0);
}

function getBalance(id) {
  return getCreditsFor(id) - getPaymentsFor(id);
}

function formatDate(isoStr) {
  if (!isoStr) return "—";
  try {
    const d = new Date(isoStr.includes("T") ? isoStr : isoStr + "T00:00:00");
    return d.toLocaleDateString(state.settings.lang === "russian" ? "ru-RU" : "uz-UZ", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch (e) {
    return isoStr;
  }
}

function formatDateTime(isoStr) {
  if (!isoStr) return "—";
  try {
    const d = new Date(isoStr);
    return d.toLocaleDateString("uz-UZ", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  } catch (e) {
    return isoStr;
  }
}

// Avatar Initials & Color Generator
function getAvatarBadge(name = "") {
  const parts = name.trim().split(" ");
  let initials = parts[0] ? parts[0][0].toUpperCase() : "U";
  if (parts.length > 1 && parts[1]) initials += parts[1][0].toUpperCase();

  const gradients = [
    "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    "linear-gradient(135deg, #10b981, #059669)",
    "linear-gradient(135deg, #f59e0b, #d97706)",
    "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    "linear-gradient(135deg, #ec4899, #be185d)",
    "linear-gradient(135deg, #06b6d4, #0e7490)"
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const grad = gradients[Math.abs(hash) % gradients.length];

  return `<div class="avatar-initials" style="background:${grad}">${initials}</div>`;
}

// Financial KPI Calculations
function getMetrics() {
  const totalCredit = state.transactions.filter(x => x.type === "credit").reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalPaid = state.transactions.filter(x => x.type === "payment").reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalDebt = totalCredit - totalPaid;

  const today = todayStr();
  const todayPaid = state.transactions
    .filter(x => x.type === "payment" && x.createdAt && x.createdAt.slice(0, 10) === today)
    .reduce((a, b) => a + Number(b.amount || 0), 0);

  // Overdue calculation based on customers who still have open debt and past dueDate
  let overdueDebt = 0;
  let overdueCount = 0;
  let todayDueCount = 0;

  state.customers.forEach(c => {
    const bal = getBalance(c.id);
    if (bal > 0) {
      // Find oldest active unpaid credit with dueDate
      const dueCredits = state.transactions.filter(t => t.customerId === c.id && t.type === "credit" && t.dueDate);
      const isOverdue = dueCredits.some(t => t.dueDate < today);
      const isTodayDue = dueCredits.some(t => t.dueDate === today);

      if (isOverdue) {
        overdueDebt += bal;
        overdueCount++;
      } else if (isTodayDue) {
        todayDueCount++;
      }
    }
  });

  const recoveryRate = totalCredit > 0 ? Math.round((totalPaid / totalCredit) * 100) : 100;

  return {
    totalDebt: Math.max(0, totalDebt),
    todayPaid,
    overdueDebt,
    overdueCount,
    todayDueCount,
    totalCustomers: state.customers.length,
    activeDebtors: state.customers.filter(c => getBalance(c.id) > 0).length,
    recoveryRate,
    totalCredit,
    totalPaid
  };
}

// Notification Toasts
function toast(msg, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const icon = type === "success" ? "fa-circle-check" : type === "danger" ? "fa-triangle-exclamation" : "fa-circle-info";
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `<i class="fa-solid ${icon} toast-icon"></i><span class="toast-message">${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(100%)";
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

// Navigation & Tab Switching
function navigate(page) {
  sound.playClick();
  currentPage = page;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Theme Toggle
function toggleTheme() {
  sound.playClick();
  const current = state.settings.theme === "dark" ? "light" : "dark";
  state.settings.theme = current;
  document.documentElement.setAttribute("data-theme", current);
  save();
  render();
  toast(current === "dark" ? "Kechki rejim yoqildi 🌙" : "Kunduzgi rejim yoqildi ☀️", "info");
}

function toggleSound() {
  state.settings.sound = !state.settings.sound;
  save();
  if (state.settings.sound) sound.playClick();
  render();
  toast(state.settings.sound ? "Ovozli signallar yoqildi 🔔" : "Ovoz o‘chirildi 🔕", "info");
}

// App Shell
function shell(contentHtml) {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const online = navigator.onLine;
  const dark = state.settings.theme === "dark";
  const snd = state.settings.sound;
  const metrics = getMetrics();

  document.documentElement.setAttribute("data-theme", state.settings.theme || "light");

  const appEl = document.getElementById("app");
  appEl.innerHTML = `
    <!-- Top Bar Header -->
    <header class="topbar">
      <div class="brand-wrapper" onclick="navigate('dashboard')">
        <img src="logo.jpg" alt="Nasiya Pro Logo" class="brand-logo-img">
        <div class="brand-title">
          <div class="brand-name">
            ${l.appName}
            <span class="brand-badge">PRO v2</span>
          </div>
          <div class="brand-subtitle">${esc(state.shop.name || l.tagline)}</div>
        </div>
      </div>

      <div class="top-actions">
        <div class="status-pill" title="Internet holati">
          <span class="status-dot ${online ? "" : "offline"}"></span>
          <span>${online ? "Online" : "Offline"}</span>
        </div>

        <button class="icon-btn" onclick="toggleSound()" title="${l.soundFX}">
          <i class="fa-solid ${snd ? "fa-volume-high" : "fa-volume-xmark"}"></i>
        </button>

        <button class="icon-btn" onclick="toggleTheme()" title="${l.themeToggle}">
          <i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>
        </button>
      </div>
    </header>

    <!-- Main Container -->
    <main class="container">
      <!-- Desktop & Tablet Tabs -->
      <nav class="nav-tabs">
        <button class="nav-tab-btn ${currentPage === "dashboard" ? "active" : ""}" onclick="navigate('dashboard')">
          <i class="fa-solid fa-chart-pie"></i> ${l.dashboard}
        </button>
        <button class="nav-tab-btn ${currentPage === "customers" ? "active" : ""}" onclick="navigate('customers')">
          <i class="fa-solid fa-users"></i> ${l.customers}
          <span class="nav-badge-count">${state.customers.length}</span>
        </button>
        <button class="nav-tab-btn ${currentPage === "debts" ? "active" : ""}" onclick="navigate('debts')">
          <i class="fa-solid fa-clock"></i> ${l.debts}
          ${metrics.overdueCount > 0 ? `<span class="nav-badge-count">${metrics.overdueCount}</span>` : ""}
        </button>
        <button class="nav-tab-btn ${currentPage === "analytics" ? "active" : ""}" onclick="navigate('analytics')">
          <i class="fa-solid fa-chart-line"></i> ${l.analytics}
        </button>
        <button class="nav-tab-btn ${currentPage === "settings" ? "active" : ""}" onclick="navigate('settings')">
          <i class="fa-solid fa-sliders"></i> ${l.settings}
        </button>
      </nav>

      <!-- Dynamic Page Content -->
      ${contentHtml}
    </main>

    <!-- Mobile Bottom Navigation -->
    <nav class="mobile-nav-bar">
      <button class="mobile-nav-item ${currentPage === "dashboard" ? "active" : ""}" onclick="navigate('dashboard')">
        <i class="fa-solid fa-chart-pie"></i>
        <span>${l.dashboard}</span>
      </button>
      <button class="mobile-nav-item ${currentPage === "customers" ? "active" : ""}" onclick="navigate('customers')">
        <i class="fa-solid fa-users"></i>
        <span>${l.customers}</span>
      </button>
      <button class="mobile-nav-item ${currentPage === "debts" ? "active" : ""}" onclick="navigate('debts')">
        <i class="fa-solid fa-clock"></i>
        <span>${l.debts}</span>
      </button>
      <button class="mobile-nav-item ${currentPage === "analytics" ? "active" : ""}" onclick="navigate('analytics')">
        <i class="fa-solid fa-chart-line"></i>
        <span>${l.analytics}</span>
      </button>
      <button class="mobile-nav-item ${currentPage === "settings" ? "active" : ""}" onclick="navigate('settings')">
        <i class="fa-solid fa-sliders"></i>
        <span>${l.settings}</span>
      </button>
    </nav>
  `;
}

// --------------------------------------------------------------------------
// PAGE: DASHBOARD
// --------------------------------------------------------------------------
function renderDashboard() {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const m = getMetrics();

  // Top Debtors (sorted by outstanding balance)
  const topDebtors = state.customers
    .map(c => ({ customer: c, bal: getBalance(c.id) }))
    .filter(x => x.bal > 0)
    .sort((a, b) => b.bal - a.bal)
    .slice(0, 5);

  // Recent transactions
  const recentTxs = [...state.transactions]
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, 6);

  const nowFormatted = new Date().toLocaleDateString(langKey === "russian" ? "ru-RU" : "uz-UZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const content = `
    <!-- Hero Welcome Banner with 3D Illustration -->
    <div class="hero-card">
      <div class="hero-left">
        <h1>
          <span>${esc(state.shop.name)}</span>
          <span style="font-size: 20px;">✨</span>
        </h1>
        <p>Avtomatlashtirilgan, tezkor va xavfsiz nasiya daftari hamda to‘lovlar boshqaruvi.</p>
        <div class="hero-date-badge">
          <i class="fa-regular fa-calendar-check"></i>
          <span>${nowFormatted}</span>
        </div>
      </div>
      <img src="banner.jpg" alt="Nasiya Fintech 3D Safe" class="hero-img">
    </div>

    <!-- Quick Action Launch Buttons -->
    <div class="quick-actions-bar">
      <button class="btn-action primary" onclick="openTransactionModal('credit')">
        <i class="fa-solid fa-plus-circle"></i>
        <span>${l.giveCredit}</span>
      </button>
      <button class="btn-action success" onclick="openTransactionModal('payment')">
        <i class="fa-solid fa-hand-holding-dollar"></i>
        <span>${l.takePayment}</span>
      </button>
      <button class="btn-action warning" onclick="openCustomerModal()">
        <i class="fa-solid fa-user-plus"></i>
        <span>${l.addCustomer}</span>
      </button>
      <button class="btn-action outline" onclick="openQuickReceiptModal()">
        <i class="fa-solid fa-receipt"></i>
        <span>${l.printReceipt}</span>
      </button>
    </div>

    <!-- 4 Main KPI Cards Grid -->
    <div class="metrics-grid">
      <!-- Total Debt -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-wrap red">
            <i class="fa-solid fa-wallet"></i>
          </div>
          <span class="metric-trend danger">
            <i class="fa-solid fa-arrow-trend-up"></i> Nasiya
          </span>
        </div>
        <div>
          <div class="metric-label">${l.totalDebt}</div>
          <div class="metric-value amount-display debt">${money(m.totalDebt)}</div>
          <div class="metric-sub">${m.activeDebtors} ta qarzdor mijoz mavjud</div>
        </div>
      </div>

      <!-- Today's Collection -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-wrap green">
            <i class="fa-solid fa-coins"></i>
          </div>
          <span class="metric-trend success">
            <i class="fa-solid fa-check"></i> Bugun
          </span>
        </div>
        <div>
          <div class="metric-label">${l.todayPaid}</div>
          <div class="metric-value amount-display paid">${money(m.todayPaid)}</div>
          <div class="metric-sub">Kassaga tushgan toza naqd/plastik</div>
        </div>
      </div>

      <!-- Overdue Debt -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-wrap purple">
            <i class="fa-solid fa-bell"></i>
          </div>
          <span class="metric-trend ${m.overdueCount > 0 ? "danger" : "neutral"}">
            ${m.overdueCount > 0 ? `${m.overdueCount} ta kechikkan` : "Hammasi joyida"}
          </span>
        </div>
        <div>
          <div class="metric-label">${l.overdue}</div>
          <div class="metric-value amount-display ${m.overdueDebt > 0 ? "debt" : "zero"}">${money(m.overdueDebt)}</div>
          <div class="metric-sub">Muddati o‘tgan to‘lovlar summasi</div>
        </div>
      </div>

      <!-- Active Customers -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-wrap blue">
            <i class="fa-solid fa-users"></i>
          </div>
          <span class="metric-trend success">
            ${m.recoveryRate}% Qaytarilish
          </span>
        </div>
        <div>
          <div class="metric-label">${l.customersCount}</div>
          <div class="metric-value">${m.totalCustomers} <span style="font-size:15px;color:var(--text-muted);font-weight:600">nafar</span></div>
          <div class="metric-sub">Umumiy ro‘yxatdagi xaridorlar</div>
        </div>
      </div>
    </div>

    <!-- Analytics Progress Bar Widget -->
    <div class="analytics-widget">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <strong style="font-size:15px; color:var(--text-primary);"><i class="fa-solid fa-chart-simple" style="color:var(--primary);margin-right:6px"></i> ${l.recoveryRate}: ${m.recoveryRate}%</strong>
          <p style="font-size:12px; color:var(--text-muted); margin-top:2px;">Jami berilgan qarzning qancha qismi qaytib kelgani</p>
        </div>
        <div style="font-size:14px; font-weight:700; color:var(--text-secondary);">
          ${money(m.totalPaid)} / ${money(m.totalCredit)}
        </div>
      </div>
      <div class="progress-split">
        <div class="progress-split-segment" style="width: ${m.recoveryRate}%; background: var(--success);" title="Qaytarilgan: ${m.recoveryRate}%"></div>
        <div class="progress-split-segment" style="width: ${100 - m.recoveryRate}%; background: var(--danger);" title="Qolgan qarz: ${100 - m.recoveryRate}%"></div>
      </div>
      <div class="progress-legend">
        <div class="legend-item"><span class="legend-dot" style="background:var(--success)"></span> <span>To‘langan (${money(m.totalPaid)})</span></div>
        <div class="legend-item"><span class="legend-dot" style="background:var(--danger)"></span> <span>Qolgan qarz (${money(m.totalDebt)})</span></div>
      </div>
    </div>

    <!-- Two-Column Layout: Top Debtors & Recent Activity -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
      <!-- Top Debtors -->
      <div>
        <div class="section-header">
          <h2><i class="fa-solid fa-fire" style="color:var(--danger)"></i> ${l.topDebtors}</h2>
          <button class="btn-sm outline" onclick="navigate('customers')">${l.customers} <i class="fa-solid fa-chevron-right"></i></button>
        </div>
        <div class="table-card">
          <div class="table-responsive">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>${l.name}</th>
                  <th>${l.balance}</th>
                  <th>${l.actions}</th>
                </tr>
              </thead>
              <tbody>
                ${topDebtors.length ? topDebtors.map(item => `
                  <tr>
                    <td>
                      <div class="customer-cell">
                        ${getAvatarBadge(item.customer.name)}
                        <div class="customer-info-wrap">
                          <div class="name">${esc(item.customer.name)}</div>
                          <div class="meta">${esc(item.customer.phone || "—")}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="amount-display debt">${money(item.bal)}</span>
                    </td>
                    <td>
                      <div class="table-actions">
                        <button class="btn-sm primary" onclick="openProfileModal('${item.customer.id}')" title="Profil">
                          <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="btn-sm success" onclick="openTransactionModal('payment', '${item.customer.id}')" title="To‘lov olish">
                          <i class="fa-solid fa-hand-holding-dollar"></i>
                        </button>
                        ${item.customer.phone ? `
                          <a href="tel:${item.customer.phone}" class="btn-sm outline" title="Qo‘ng‘iroq">
                            <i class="fa-solid fa-phone"></i>
                          </a>
                        ` : ""}
                      </div>
                    </td>
                  </tr>
                `).join("") : `
                  <tr>
                    <td colspan="3" class="empty-state">
                      <i class="fa-solid fa-circle-check empty-state-icon" style="color:var(--success)"></i>
                      <h3>Qarzdorlar yo‘q!</h3>
                      <p>Barcha mijozlar o‘z qarzlarini yopishgan.</p>
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Recent Transactions Feed -->
      <div>
        <div class="section-header">
          <h2><i class="fa-solid fa-clock-rotate-left" style="color:var(--primary)"></i> ${l.recentTransactions}</h2>
          <button class="btn-sm outline" onclick="navigate('debts')">${l.debts} <i class="fa-solid fa-chevron-right"></i></button>
        </div>
        <div class="table-card" style="padding:16px;">
          ${recentTxs.length ? `
            <div class="timeline">
              ${recentTxs.map(tx => {
                const c = getCustomer(tx.customerId);
                const isCredit = tx.type === "credit";
                return `
                  <div class="timeline-item">
                    <div class="timeline-left">
                      <div class="timeline-badge-icon ${isCredit ? "credit" : "payment"}">
                        <i class="fa-solid ${isCredit ? "fa-arrow-up-right-from-square" : "fa-arrow-down-left-and-up-right-to-center"}"></i>
                      </div>
                      <div>
                        <div class="timeline-desc">${c ? esc(c.name) : "Noma’lum"}</div>
                        <div class="timeline-date">${formatDateTime(tx.createdAt)} • ${esc(tx.description || (isCredit ? l.credit : l.payment))}</div>
                      </div>
                    </div>
                    <div class="timeline-right">
                      <div class="amount-display ${isCredit ? "debt" : "paid"}">
                        ${isCredit ? "+" : "-"} ${money(tx.amount)}
                      </div>
                      <div style="font-size:11px;color:var(--text-muted);font-weight:600">${isCredit ? l.credit : l.payment}</div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `
            <div class="empty-state">
              <i class="fa-solid fa-receipt empty-state-icon"></i>
              <h3>Amallar mavjud emas</h3>
              <p>Qarz berish yoki to‘lov olish tugmalari orqali birinchi amalni bajaring.</p>
            </div>
          `}
        </div>
      </div>
    </div>
  `;

  shell(content);
}

// --------------------------------------------------------------------------
// PAGE: CUSTOMERS DIRECTORY
// --------------------------------------------------------------------------
function renderCustomers() {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];

  // Filtering customers
  let filtered = state.customers.filter(c => {
    const q = currentSearchQuery.toLowerCase().trim();
    const matchSearch = !q || (c.name + " " + (c.phone || "") + " " + (c.address || "") + " " + (c.note || "")).toLowerCase().includes(q);
    const bal = getBalance(c.id);

    if (!matchSearch) return false;
    if (currentCustomerFilter === "debt") return bal > 0;
    if (currentCustomerFilter === "settled") return bal <= 0;
    return true;
  });

  const totalDebtorsCount = state.customers.filter(c => getBalance(c.id) > 0).length;

  const content = `
    <div class="section-header">
      <div>
        <h2><i class="fa-solid fa-users" style="color:var(--primary)"></i> ${l.customers} (${state.customers.length})</h2>
        <p style="font-size:13px; color:var(--text-muted);">Mijozlar ro‘yxati, qarz qoldiqlari va tezkor aloqa</p>
      </div>
      <button class="btn-action primary" onclick="openCustomerModal()">
        <i class="fa-solid fa-user-plus"></i> ${l.addCustomer}
      </button>
    </div>

    <!-- Search & Filter Controls -->
    <div class="filter-bar">
      <div class="search-input-wrap">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input 
          id="customerSearchInput" 
          type="text" 
          class="search-input" 
          placeholder="${l.searchPlaceholder}" 
          value="${esc(currentSearchQuery)}"
          oninput="handleCustomerSearch(this.value)"
        >
      </div>

      <div class="filter-pills">
        <button class="filter-pill ${currentCustomerFilter === "all" ? "active" : ""}" onclick="filterCustomerTab('all')">
          ${l.filterAll} (${state.customers.length})
        </button>
        <button class="filter-pill ${currentCustomerFilter === "debt" ? "active" : ""}" onclick="filterCustomerTab('debt')">
          ${l.filterInDebt} (${totalDebtorsCount})
        </button>
        <button class="filter-pill ${currentCustomerFilter === "settled" ? "active" : ""}" onclick="filterCustomerTab('settled')">
          ${l.filterSettled} (${state.customers.length - totalDebtorsCount})
        </button>
      </div>
    </div>

    <!-- Customers Table -->
    <div class="table-card">
      <div class="table-responsive">
        <table class="modern-table">
          <thead>
            <tr>
              <th>${l.name}</th>
              <th>${l.phone}</th>
              <th>${l.address} / ${l.note}</th>
              <th>${l.balance}</th>
              <th>${l.actions}</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map(c => {
              const bal = getBalance(c.id);
              return `
                <tr>
                  <td>
                    <div class="customer-cell">
                      ${getAvatarBadge(c.name)}
                      <div class="customer-info-wrap">
                        <div class="name" style="cursor:pointer" onclick="openProfileModal('${c.id}')">${esc(c.name)}</div>
                        <div class="meta">${formatDate(c.createdAt)} qo‘shilgan</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    ${c.phone ? `
                      <a href="tel:${c.phone}" style="font-weight:600;color:var(--primary);display:inline-flex;align-items:center;gap:6px">
                        <i class="fa-solid fa-phone" style="font-size:12px"></i> ${esc(c.phone)}
                      </a>
                    ` : `<span style="color:var(--text-muted)">—</span>`}
                  </td>
                  <td>
                    <div style="font-size:13px; font-weight:600; color:var(--text-secondary)">${esc(c.address || "—")}</div>
                    <div style="font-size:11px; color:var(--text-muted)">${esc(c.note || "")}</div>
                  </td>
                  <td>
                    <span class="amount-display ${bal > 0 ? "debt" : "zero"}">${money(bal)}</span>
                  </td>
                  <td>
                    <div class="table-actions">
                      <button class="btn-sm warning" onclick="openTransactionModal('credit', '${c.id}')" title="${l.giveCredit}">
                        <i class="fa-solid fa-plus"></i> ${l.credit}
                      </button>
                      <button class="btn-sm success" onclick="openTransactionModal('payment', '${c.id}')" title="${l.takePayment}">
                        <i class="fa-solid fa-check"></i> ${l.payment}
                      </button>
                      <button class="btn-sm primary" onclick="openProfileModal('${c.id}')" title="${l.history}">
                        <i class="fa-solid fa-eye"></i>
                      </button>
                      <button class="btn-sm outline" onclick="openCustomerModal('${c.id}')" title="Tahrirlash">
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button class="btn-sm danger" onclick="deleteCustomer('${c.id}')" title="O‘chirish">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("") : `
              <tr>
                <td colspan="5" class="empty-state">
                  <i class="fa-solid fa-user-slash empty-state-icon"></i>
                  <h3>Mijozlar topilmadi</h3>
                  <p>Qidiruv so‘zini o‘zgartiring yoki yangi mijoz qo‘shing.</p>
                  <button class="btn-action primary" onclick="openCustomerModal()">${l.addCustomer}</button>
                </td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  shell(content);
}

function handleCustomerSearch(val) {
  currentSearchQuery = val;
  // Soft re-render only table or full view
  renderCustomers();
  const input = document.getElementById("customerSearchInput");
  if (input) {
    input.focus();
    input.setSelectionRange(val.length, val.length);
  }
}

function filterCustomerTab(tab) {
  sound.playClick();
  currentCustomerFilter = tab;
  renderCustomers();
}

// --------------------------------------------------------------------------
// PAGE: DEBTS & DEADLINES
// --------------------------------------------------------------------------
function renderDebts() {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const today = todayStr();

  // Find all active debts
  let debtList = [];
  state.transactions
    .filter(tx => tx.type === "credit")
    .forEach(tx => {
      const c = getCustomer(tx.customerId);
      if (!c) return;
      const customerBal = getBalance(c.id);
      if (customerBal <= 0) return; // customer already cleared debt

      let statusType = "future";
      let statusText = l.future;
      let daysDiff = 0;

      if (tx.dueDate) {
        if (tx.dueDate < today) {
          statusType = "red";
          const diffMs = new Date(today) - new Date(tx.dueDate);
          daysDiff = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)));
          statusText = `${daysDiff} ${l.daysOverdue}`;
        } else if (tx.dueDate === today) {
          statusType = "yellow";
          statusText = l.dueToday;
        } else {
          statusType = "green";
          statusText = l.future;
        }
      }

      debtList.push({
        tx,
        customer: c,
        customerBal,
        statusType,
        statusText,
        daysDiff
      });
    });

  // Sort by urgency: overdue first, then today, then future
  debtList.sort((a, b) => {
    if (a.statusType === "red" && b.statusType !== "red") return -1;
    if (b.statusType === "red" && a.statusType !== "red") return 1;
    return (a.tx.dueDate || "9999").localeCompare(b.tx.dueDate || "9999");
  });

  if (currentDebtFilter === "overdue") {
    debtList = debtList.filter(x => x.statusType === "red");
  } else if (currentDebtFilter === "today") {
    debtList = debtList.filter(x => x.statusType === "yellow");
  }

  const content = `
    <div class="section-header">
      <div>
        <h2><i class="fa-solid fa-clock" style="color:var(--warning)"></i> ${l.debts}</h2>
        <p style="font-size:13px; color:var(--text-muted);">Muddati kelgan va kechikkan to‘lovlarni nazorat qilish hamda eslatma yuborish</p>
      </div>
      <button class="btn-action warning" onclick="openTransactionModal('credit')">
        <i class="fa-solid fa-plus-circle"></i> ${l.giveCredit}
      </button>
    </div>

    <!-- Debt Filter Pills -->
    <div class="filter-bar">
      <div class="filter-pills">
        <button class="filter-pill ${currentDebtFilter === "all" ? "active" : ""}" onclick="filterDebtTab('all')">
          ${l.filterAll}
        </button>
        <button class="filter-pill ${currentDebtFilter === "overdue" ? "active" : ""}" onclick="filterDebtTab('overdue')">
          <i class="fa-solid fa-triangle-exclamation" style="color:var(--danger)"></i> ${l.filterOverdue}
        </button>
        <button class="filter-pill ${currentDebtFilter === "today" ? "active" : ""}" onclick="filterDebtTab('today')">
          <i class="fa-solid fa-calendar-day" style="color:var(--warning)"></i> ${l.dueToday}
        </button>
      </div>
    </div>

    <!-- Debts Table -->
    <div class="table-card">
      <div class="table-responsive">
        <table class="modern-table">
          <thead>
            <tr>
              <th>${l.name}</th>
              <th>Berilgan Qarz</th>
              <th>${l.product}</th>
              <th>${l.dueDate}</th>
              <th>${l.status}</th>
              <th>Hozirgi Qoldiq</th>
              <th>${l.actions}</th>
            </tr>
          </thead>
          <tbody>
            ${debtList.length ? debtList.map(item => `
              <tr>
                <td>
                  <div class="customer-cell">
                    ${getAvatarBadge(item.customer.name)}
                    <div class="customer-info-wrap">
                      <div class="name" style="cursor:pointer" onclick="openProfileModal('${item.customer.id}')">${esc(item.customer.name)}</div>
                      <div class="meta">${esc(item.customer.phone || "—")}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <strong style="color:var(--text-primary)">${money(item.tx.amount)}</strong>
                </td>
                <td>
                  <span style="font-size:13px; color:var(--text-secondary)">${esc(item.tx.description || "—")}</span>
                </td>
                <td>
                  <span style="font-weight:600">${formatDate(item.tx.dueDate)}</span>
                </td>
                <td>
                  <span class="status-badge ${item.statusType}">
                    ${item.statusType === "red" ? '<i class="fa-solid fa-triangle-exclamation"></i>' : item.statusType === "yellow" ? '<i class="fa-solid fa-hourglass-half"></i>' : '<i class="fa-solid fa-circle-check"></i>'}
                    ${item.statusText}
                  </span>
                </td>
                <td>
                  <span class="amount-display debt">${money(item.customerBal)}</span>
                </td>
                <td>
                  <div class="table-actions">
                    <button class="btn-sm success" onclick="openTransactionModal('payment', '${item.customer.id}')" title="${l.takePayment}">
                      <i class="fa-solid fa-hand-holding-dollar"></i> ${l.payment}
                    </button>
                    <button class="btn-sm primary" onclick="openReminderModal('${item.customer.id}', '${item.tx.amount}')" title="${l.sendReminder}">
                      <i class="fa-solid fa-paper-plane"></i> ${l.sendReminder}
                    </button>
                  </div>
                </td>
              </tr>
            `).join("") : `
              <tr>
                <td colspan="7" class="empty-state">
                  <i class="fa-solid fa-circle-check empty-state-icon" style="color:var(--success)"></i>
                  <h3>Ushbu toifada qarzlar mavjud emas!</h3>
                  <p>Muddati o‘tgan yoki to‘lanmagan qarzlar yo‘q.</p>
                </td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  shell(content);
}

function filterDebtTab(tab) {
  sound.playClick();
  currentDebtFilter = tab;
  renderDebts();
}

// --------------------------------------------------------------------------
// PAGE: ANALYTICS & REPORTS
// --------------------------------------------------------------------------
function renderAnalytics() {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const m = getMetrics();

  const content = `
    <div class="section-header">
      <div>
        <h2><i class="fa-solid fa-chart-line" style="color:var(--primary)"></i> ${l.analytics} & Hisobotlar</h2>
        <p style="font-size:13px; color:var(--text-muted);">Savdo aylanmasi, qarzlar qaytish dinamikasi va eksport</p>
      </div>
      <button class="btn-action primary" onclick="exportToCSV()">
        <i class="fa-solid fa-file-excel"></i> ${l.exportExcel}
      </button>
    </div>

    <!-- Analytics KPI Cards -->
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-label">Jami Berilgan Nasiya</div>
        <div class="metric-value amount-display debt">${money(m.totalCredit)}</div>
        <div class="metric-sub">Dastur boshlanganidan buyon</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Jami Qaytarilgan Summa</div>
        <div class="metric-value amount-display paid">${money(m.totalPaid)}</div>
        <div class="metric-sub">Kassaga qabul qilingan</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Hozirgi Umumiy Nasiya</div>
        <div class="metric-value amount-display">${money(m.totalDebt)}</div>
        <div class="metric-sub">Mijozlar zimmasidagi qarz</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">O‘rtacha Qarz Miqdori</div>
        <div class="metric-value">${money(m.activeDebtors > 0 ? m.totalDebt / m.activeDebtors : 0)}</div>
        <div class="metric-sub">Har bir qarzdor mijozga</div>
      </div>
    </div>

    <!-- Visual Breakdown Card -->
    <div class="table-card" style="padding: 24px; margin-bottom: 24px;">
      <h3 style="font-size:16px; margin-bottom:16px;"><i class="fa-solid fa-scale-balanced" style="color:var(--primary);margin-right:8px"></i> Qarz va To‘lov nisbati</h3>
      <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
        <div style="flex:1; min-width:280px;">
          <div style="margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px; margin-bottom:4px;">
              <span>Qaytarilgan: ${money(m.totalPaid)}</span>
              <span style="color:var(--success)">${m.recoveryRate}%</span>
            </div>
            <div style="height:10px; background:var(--bg-subtle); border-radius:10px; overflow:hidden">
              <div style="height:100%; width:${m.recoveryRate}%; background:var(--success)"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px; margin-bottom:4px;">
              <span>Qolgan qarz: ${money(m.totalDebt)}</span>
              <span style="color:var(--danger)">${100 - m.recoveryRate}%</span>
            </div>
            <div style="height:10px; background:var(--bg-subtle); border-radius:10px; overflow:hidden">
              <div style="height:100%; width:${100 - m.recoveryRate}%; background:var(--danger)"></div>
            </div>
          </div>
        </div>

        <div style="padding:16px; border-radius:var(--radius-md); background:var(--bg-subtle); border:1px solid var(--border); min-width:240px;">
          <div style="font-size:13px; color:var(--text-muted); font-weight:600">Jami Tranzaksiyalar</div>
          <div style="font-size:24px; font-weight:800; color:var(--text-primary); margin: 4px 0">${state.transactions.length} ta</div>
          <div style="font-size:12px; color:var(--text-secondary)">
            <span style="color:var(--danger);font-weight:700">${state.transactions.filter(x => x.type === "credit").length}</span> qarz berish / 
            <span style="color:var(--success);font-weight:700">${state.transactions.filter(x => x.type === "payment").length}</span> to‘lov olish
          </div>
        </div>
      </div>
    </div>
  `;

  shell(content);
}

// --------------------------------------------------------------------------
// PAGE: SETTINGS & BACKUP
// --------------------------------------------------------------------------
function renderSettings() {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];

  const content = `
    <div class="section-header">
      <div>
        <h2><i class="fa-solid fa-sliders" style="color:var(--primary)"></i> ${l.settings}</h2>
        <p style="font-size:13px; color:var(--text-muted);">Do‘kon ma’lumotlari, zaxira nusxa va tizim parametrlari</p>
      </div>
    </div>

    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
      <!-- Shop Details Form -->
      <div class="table-card" style="padding: 24px;">
        <h3 style="font-size:17px; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
          <i class="fa-solid fa-store" style="color:var(--primary)"></i> ${l.shopName}
        </h3>

        <div class="form-group">
          <label>${l.shopName}</label>
          <input id="setShopName" type="text" value="${esc(state.shop.name || "")}" placeholder="Do‘kon yoki savdo markazi">
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${l.shopPhone}</label>
            <input id="setShopPhone" type="tel" value="${esc(state.shop.phone || "")}" placeholder="+998 90 123-45-67">
          </div>
          <div class="form-group">
            <label>Valyuta belgisi</label>
            <input id="setShopCurrency" type="text" value="${esc(state.shop.currency || "so‘m")}">
          </div>
        </div>

        <div class="form-group">
          <label>${l.shopAddress}</label>
          <input id="setShopAddress" type="text" value="${esc(state.shop.address || "")}" placeholder="Shahar, tuman, ko‘cha">
        </div>

        <div class="form-group">
          <label>${l.receiptFooter}</label>
          <input id="setShopFooter" type="text" value="${esc(state.shop.footerNote || "")}">
        </div>

        <button class="btn-action primary" onclick="saveShopSettings()" style="width:100%; margin-top:10px;">
          <i class="fa-solid fa-floppy-disk"></i> ${l.save}
        </button>
      </div>

      <!-- App Preferences & Data Tools -->
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div class="table-card" style="padding: 24px;">
          <h3 style="font-size:17px; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-gear" style="color:var(--info)"></i> Tizim parametrlari
          </h3>

          <div class="form-group">
            <label>${l.language}</label>
            <select id="setLanguage" onchange="changeLanguage(this.value)">
              <option value="latin" ${state.settings.lang === "latin" ? "selected" : ""}>O‘zbekcha — Lotin</option>
              <option value="cyrillic" ${state.settings.lang === "cyrillic" ? "selected" : ""}>Ўзбекча — Кирилл</option>
              <option value="russian" ${state.settings.lang === "russian" ? "selected" : ""}>Русский</option>
            </select>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 0; border-top:1px solid var(--border)">
            <div>
              <div style="font-weight:700; font-size:14px;">${l.soundFX}</div>
              <div style="font-size:12px; color:var(--text-muted)">Amallarda tovush signali yangrashi</div>
            </div>
            <button class="btn-sm ${state.settings.sound ? "success" : "outline"}" onclick="toggleSound()">
              ${state.settings.sound ? '<i class="fa-solid fa-volume-high"></i> Yoqilgan' : '<i class="fa-solid fa-volume-xmark"></i> O‘chirilgan'}
            </button>
          </div>
        </div>

        <!-- Backup & Restore -->
        <div class="table-card" style="padding: 24px;">
          <h3 style="font-size:17px; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-database" style="color:var(--success)"></i> Ma’lumotlar Zaxirasi
          </h3>
          <p style="font-size:13px; color:var(--text-muted); margin-bottom:16px;">
            Telefon yoki kompyuterni almashtirsangiz, barcha ma’lumotlaringizni fayl qilib saqlab oling va qayta yuklang.
          </p>

          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn-sm primary" onclick="exportBackupJSON()">
              <i class="fa-solid fa-download"></i> ${l.backupData}
            </button>

            <label class="btn-sm outline" style="cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-upload"></i> ${l.restoreData}
              <input type="file" accept=".json" style="display:none" onchange="importBackupJSON(event)">
            </label>

            <button class="btn-sm danger" onclick="resetToDemo()">
              <i class="fa-solid fa-rotate-left"></i> ${l.demoReset}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  shell(content);
}

function saveShopSettings() {
  sound.playClick();
  state.shop.name = document.getElementById("setShopName").value.trim() || "Do‘kon";
  state.shop.phone = document.getElementById("setShopPhone").value.trim();
  state.shop.currency = document.getElementById("setShopCurrency").value.trim() || "so‘m";
  state.shop.address = document.getElementById("setShopAddress").value.trim();
  state.shop.footerNote = document.getElementById("setShopFooter").value.trim();
  save();
  render();
  toast(t[state.settings.lang].customerSaved, "success");
}

function changeLanguage(newLang) {
  sound.playClick();
  state.settings.lang = newLang;
  save();
  render();
}

function resetToDemo() {
  if (!confirm("Barcha ma’lumotlar o‘chirilib, namuna holatiga qaytariladi. Rozimisiz?")) return;
  state = getSampleData();
  save();
  render();
  toast("Boshlang‘ich ma’lumotlar tiklandi!", "info");
}

// --------------------------------------------------------------------------
// MODAL SYSTEM
// --------------------------------------------------------------------------
function showModal(titleHtml, bodyHtml, footerHtml = "") {
  sound.playClick();
  const container = document.getElementById("modal-container");
  container.innerHTML = `
    <div class="modal-overlay" onclick="closeModalOnBackdrop(event)">
      <div class="modal-card">
        <div class="modal-header">
          <h3>${titleHtml}</h3>
          <button class="modal-close-btn" onclick="closeModal()">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
      </div>
    </div>
  `;
}

function closeModal() {
  sound.playClick();
  const container = document.getElementById("modal-container");
  if (container) container.innerHTML = "";
}

function closeModalOnBackdrop(e) {
  if (e.target.classList.contains("modal-overlay")) {
    closeModal();
  }
}

// Modal: Add / Edit Customer
function openCustomerModal(customerId = null) {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const editCustomer = customerId ? getCustomer(customerId) : null;

  const title = editCustomer 
    ? `<i class="fa-solid fa-pen-to-square" style="color:var(--primary)"></i> Mijozni Tahrirlash` 
    : `<i class="fa-solid fa-user-plus" style="color:var(--primary)"></i> ${l.addCustomer}`;

  const body = `
    <div class="form-group">
      <label>${l.name} *</label>
      <input id="modalCustName" type="text" value="${editCustomer ? esc(editCustomer.name) : ""}" placeholder="Masalan: Sardor Rahimov" autofocus>
    </div>
    <div class="form-group">
      <label>${l.phone}</label>
      <input id="modalCustPhone" type="tel" value="${editCustomer ? esc(editCustomer.phone) : ""}" placeholder="+998 90 123-45-67">
    </div>
    <div class="form-group">
      <label>${l.address}</label>
      <input id="modalCustAddress" type="text" value="${editCustomer ? esc(editCustomer.address) : ""}" placeholder="Masalan: Chilonzor 7, 24-uy">
    </div>
    <div class="form-group">
      <label>${l.note}</label>
      <textarea id="modalCustNote" rows="2" placeholder="Xaridor haqida qo‘shimcha ma’lumotlar...">${editCustomer ? esc(editCustomer.note) : ""}</textarea>
    </div>
  `;

  const footer = `
    <button class="btn-action outline" onclick="closeModal()">${l.cancel}</button>
    <button class="btn-action primary" onclick="submitCustomer('${customerId || ""}')">
      <i class="fa-solid fa-floppy-disk"></i> ${l.save}
    </button>
  `;

  showModal(title, body, footer);
}

function submitCustomer(customerId) {
  const name = document.getElementById("modalCustName").value.trim();
  const phone = document.getElementById("modalCustPhone").value.trim();
  const address = document.getElementById("modalCustAddress").value.trim();
  const note = document.getElementById("modalCustNote").value.trim();

  if (!name) {
    alert(t[state.settings.lang].name + " kiritilishi shart!");
    return;
  }

  if (customerId) {
    // Edit existing
    const c = getCustomer(customerId);
    if (c) {
      c.name = name;
      c.phone = phone;
      c.address = address;
      c.note = note;
    }
  } else {
    // Create new
    state.customers.unshift({
      id: uid("cust"),
      name,
      phone,
      address,
      note,
      createdAt: new Date().toISOString()
    });
  }

  save();
  closeModal();
  render();
  toast(t[state.settings.lang].customerSaved, "success");
}

function deleteCustomer(id) {
  sound.playClick();
  const c = getCustomer(id);
  if (!c) return;
  const l = t[state.settings.lang];
  if (!confirm(`${esc(c.name)} ni ro‘yxatdan o‘chirmoqchimisiz?`)) return;

  state.customers = state.customers.filter(x => x.id !== id);
  state.transactions = state.transactions.filter(x => x.customerId !== id);
  save();
  render();
  toast("Mijoz va uning barcha amallari o‘chirildi", "info");
}

// Modal: Transaction (Credit or Payment)
function openTransactionModal(type = "credit", presetCustomerId = "") {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const isCredit = type === "credit";

  const title = isCredit
    ? `<i class="fa-solid fa-plus-circle" style="color:var(--warning)"></i> ${l.giveCredit}`
    : `<i class="fa-solid fa-hand-holding-dollar" style="color:var(--success)"></i> ${l.takePayment}`;

  // Customer options with remaining balance preview
  const options = state.customers.map(c => {
    const bal = getBalance(c.id);
    return `<option value="${c.id}" ${c.id === presetCustomerId ? "selected" : ""}>${esc(c.name)} (${money(bal)})</option>`;
  }).join("");

  const body = `
    <div class="form-group">
      <label>${l.customers} *</label>
      <select id="modalTxCustomer">
        <option value="">— ${l.selectCustomer} —</option>
        ${options}
      </select>
    </div>

    <div class="form-group">
      <label>${l.amount} *</label>
      <input id="modalTxAmount" type="number" min="100" step="500" placeholder="Masalan: 150000" autofocus>
      <!-- Quick Amount Click Chips -->
      <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
        <button type="button" class="btn-sm outline" onclick="document.getElementById('modalTxAmount').value=50000">+50 ming</button>
        <button type="button" class="btn-sm outline" onclick="document.getElementById('modalTxAmount').value=100000">+100 ming</button>
        <button type="button" class="btn-sm outline" onclick="document.getElementById('modalTxAmount').value=200000">+200 ming</button>
        <button type="button" class="btn-sm outline" onclick="document.getElementById('modalTxAmount').value=500000">+500 ming</button>
        <button type="button" class="btn-sm outline" onclick="document.getElementById('modalTxAmount').value=1000000">+1 mln</button>
      </div>
    </div>

    <div class="form-group">
      <label>${isCredit ? l.product : l.note}</label>
      <input id="modalTxDesc" type="text" placeholder="${isCredit ? "Masalan: 2 qop un, go‘sht, meva..." : "Naqd pul, karta orqali to‘lov..."}">
    </div>

    ${isCredit ? `
      <div class="form-group">
        <label>${l.dueDate} (Qaytarish vaqti)</label>
        <input id="modalTxDue" type="date" value="${todayStr()}">
      </div>
    ` : ""}
  `;

  const footer = `
    <button class="btn-action outline" onclick="closeModal()">${l.cancel}</button>
    <button class="btn-action ${isCredit ? "warning" : "success"}" onclick="submitTransaction('${type}')">
      <i class="fa-solid fa-check"></i> ${isCredit ? l.saveCredit : l.savePayment}
    </button>
  `;

  showModal(title, body, footer);
}

function submitTransaction(type) {
  const l = t[state.settings.lang];
  const cid = document.getElementById("modalTxCustomer").value;
  const amount = Number(document.getElementById("modalTxAmount").value);
  const desc = document.getElementById("modalTxDesc")?.value.trim() || "";
  const dueDate = document.getElementById("modalTxDue")?.value || null;

  if (!cid) {
    alert(l.selectCustomer);
    return;
  }
  if (!amount || amount <= 0) {
    alert(l.invalidAmount);
    return;
  }

  // Record transaction
  state.transactions.unshift({
    id: uid("tx"),
    customerId: cid,
    type,
    amount,
    description: desc,
    dueDate: type === "credit" ? dueDate : null,
    createdAt: new Date().toISOString()
  });

  save();
  closeModal();

  if (type === "payment") {
    sound.playPayment();
  } else {
    sound.playCredit();
  }

  render();
  toast(l.txSaved, "success");
}

// Modal: Customer Profile & Full History
function openProfileModal(customerId) {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const c = getCustomer(customerId);
  if (!c) return;

  const bal = getBalance(c.id);
  const totalCredit = getCreditsFor(c.id);
  const totalPaid = getPaymentsFor(c.id);
  const history = state.transactions
    .filter(x => x.customerId === customerId)
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));

  const title = `
    <div style="display:flex; align-items:center; gap:10px;">
      ${getAvatarBadge(c.name)}
      <div>
        <div style="font-size:17px;font-weight:800">${esc(c.name)}</div>
        <div style="font-size:12px;color:var(--text-muted);font-weight:500">${esc(c.phone || "Telefon yo‘q")}</div>
      </div>
    </div>
  `;

  const body = `
    <!-- Customer Quick Metric Card -->
    <div class="customer-profile-hero">
      <div>
        <div style="font-size:12px;color:var(--text-muted);font-weight:600">Umumiy Nasiya Qoldig‘i</div>
        <div class="amount-display ${bal > 0 ? "debt" : "paid"}" style="font-size:24px;margin-top:2px;">
          ${money(bal)}
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">
          Jami olingan: <b>${money(totalCredit)}</b> | To‘langan: <b>${money(totalPaid)}</b>
        </div>
      </div>

      <div style="display:flex; gap:8px;">
        ${c.phone ? `
          <a href="tel:${c.phone}" class="btn-action outline" style="padding:8px 12px;font-size:12px">
            <i class="fa-solid fa-phone"></i> ${l.call}
          </a>
        ` : ""}
        <button class="btn-action primary" style="padding:8px 12px;font-size:12px" onclick="openReminderModal('${c.id}', '${bal}')">
          <i class="fa-solid fa-paper-plane"></i> ${l.sendReminder}
        </button>
      </div>
    </div>

    <!-- Quick Action Buttons -->
    <div class="profile-quick-actions">
      <button class="btn-action warning" style="flex:1" onclick="closeModal(); openTransactionModal('credit', '${c.id}')">
        <i class="fa-solid fa-plus"></i> ${l.giveCredit}
      </button>
      <button class="btn-action success" style="flex:1" onclick="closeModal(); openTransactionModal('payment', '${c.id}')">
        <i class="fa-solid fa-check"></i> ${l.takePayment}
      </button>
      <button class="btn-action outline" style="flex:1" onclick="printCustomerStatement('${c.id}')">
        <i class="fa-solid fa-print"></i> Akt Sverka
      </button>
    </div>

    <!-- History Timeline -->
    <h4 style="font-size:14px; margin-bottom:12px; color:var(--text-secondary);">
      <i class="fa-solid fa-list-check" style="margin-right:6px"></i> Amallar tarixi (${history.length})
    </h4>

    <div class="timeline">
      ${history.length ? history.map(tx => {
        const isCredit = tx.type === "credit";
        return `
          <div class="timeline-item">
            <div class="timeline-left">
              <div class="timeline-badge-icon ${isCredit ? "credit" : "payment"}">
                <i class="fa-solid ${isCredit ? "fa-arrow-up-right-from-square" : "fa-arrow-down-left-and-up-right-to-center"}"></i>
              </div>
              <div>
                <div class="timeline-desc">${esc(tx.description || (isCredit ? l.credit : l.payment))}</div>
                <div class="timeline-date">
                  ${formatDateTime(tx.createdAt)}
                  ${tx.dueDate ? ` • <span style="color:var(--warning)">Muddat: ${formatDate(tx.dueDate)}</span>` : ""}
                </div>
              </div>
            </div>
            <div class="timeline-right">
              <div class="amount-display ${isCredit ? "debt" : "paid"}">
                ${isCredit ? "+" : "-"} ${money(tx.amount)}
              </div>
              <button class="btn-sm outline" style="padding:2px 8px;font-size:10px;margin-top:4px;" onclick="openReceiptModalForTx('${tx.id}')">
                <i class="fa-solid fa-receipt"></i> Chek
              </button>
            </div>
          </div>
        `;
      }).join("") : `
        <div class="empty-state" style="padding:20px;">
          <p>Ushbu mijoz bo‘yicha amallar mavjud emas.</p>
        </div>
      `}
    </div>
  `;

  const footer = `
    <button class="btn-action outline" onclick="closeModal()">${l.close}</button>
  `;

  showModal(title, body, footer);
}

// Modal: Reminder Message Generator (Telegram / SMS)
function openReminderModal(customerId, defaultAmount = 0) {
  const langKey = state.settings.lang || "latin";
  const l = t[langKey];
  const c = getCustomer(customerId);
  if (!c) return;

  const currentBal = getBalance(c.id);
  const balDisplay = money(currentBal > 0 ? currentBal : defaultAmount);

  const shopName = state.shop.name || "Do‘kon";
  const shopPhone = state.shop.phone || "";

  // Template texts
  const msgText = langKey === "cyrillic"
    ? `Ассалому алайкум, ${c.name}! Сизнинг "${shopName}" дўконимиздан олинган насия бўйича қолдиқ қарзингиз ${balDisplay}ни ташкил этмоқда. Илтимос, тўловни ўз вақтида амалга оширишингизни сўраймиз. Маълумот учун: ${shopPhone}. Раҳмат!`
    : langKey === "russian"
    ? `Здравствуйте, ${c.name}! Напоминаем, что ваш остаток долга в магазине "${shopName}" составляет ${balDisplay}. Пожалуйста, не забудьте произвести оплату вовремя. Телефон: ${shopPhone}. Спасибо!`
    : `Assalomu alaykum, ${c.name}! Sizning "${shopName}" do‘konimizdan olingan nasiya bo‘yicha qoldiq qarzingiz ${balDisplay}ni tashkil etmoqda. Iltimos, to‘lovni o‘z vaqtida amalga oshirishingizni so‘raymiz. Aloqa uchun: ${shopPhone}. Rahmat!`;

  const encodedMsg = encodeURIComponent(msgText);
  const cleanPhone = (c.phone || "").replace(/[^\d+]/g, "");

  const title = `<i class="fa-solid fa-paper-plane" style="color:var(--primary)"></i> Eslatma Xabari`;

  const body = `
    <div class="form-group">
      <label>Mijoz: <b>${esc(c.name)}</b> (${esc(c.phone || "Telefon kiritilmagan")})</label>
      <textarea id="reminderTextBox" rows="5" style="font-size:13px; line-height:1.5;">${msgText}</textarea>
    </div>

    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
      <!-- Direct Telegram Web / App Link -->
      <a href="https://t.me/share/url?url=${encodeURIComponent(shopName)}&text=${encodedMsg}" target="_blank" class="btn-action primary" style="background:#229ED9; flex:1">
        <i class="fa-brands fa-telegram"></i> Telegram orqali yuborish
      </a>

      <!-- SMS Link -->
      ${cleanPhone ? `
        <a href="sms:${cleanPhone}?body=${encodedMsg}" class="btn-action success" style="flex:1">
          <i class="fa-solid fa-comment-sms"></i> SMS yuborish
        </a>
      ` : ""}
    </div>
  `;

  const footer = `
    <button class="btn-action outline" onclick="copyReminderText()">
      <i class="fa-solid fa-copy"></i> Matnni nusxalash
    </button>
    <button class="btn-action primary" onclick="closeModal()">${l.close}</button>
  `;

  showModal(title, body, footer);
}

function copyReminderText() {
  const el = document.getElementById("reminderTextBox");
  if (!el) return;
  el.select();
  navigator.clipboard?.writeText(el.value);
  toast("Xabar matni nusxalandi!", "success");
}

// Modal: Realistic Printable Thermal Receipt (Kassa Cheki)
function openReceiptModalForTx(txId) {
  const tx = state.transactions.find(x => x.id === txId);
  if (!tx) return;
  const c = getCustomer(tx.customerId);
  const bal = c ? getBalance(c.id) : 0;
  const isCredit = tx.type === "credit";

  const receiptHtml = `
    <div class="receipt-paper" id="printableReceiptArea">
      <div class="receipt-header">
        <div class="receipt-shop-name">${esc(state.shop.name || "BARAKA SAVDO")}</div>
        <div style="font-size:11px; margin-top:4px;">${esc(state.shop.address || "Toshkent shahar")}</div>
        <div style="font-size:11px;">Tel: ${esc(state.shop.phone || "+998 90 777-88-99")}</div>
        <div style="font-size:11px; margin-top:4px;">CHEK: #${tx.id.slice(-6).toUpperCase()}</div>
        <div style="font-size:11px;">Sana: ${formatDateTime(tx.createdAt)}</div>
      </div>

      <div class="receipt-line">
        <span>Xaridor:</span>
        <b>${c ? esc(c.name) : "Mijoz"}</b>
      </div>
      <div class="receipt-line">
        <span>Amal turi:</span>
        <b>${isCredit ? "NASIYA (QARZ)" : "TO‘LOV (QAYTARISH)"}</b>
      </div>
      <div class="receipt-line">
        <span>Izoh / Mahsulot:</span>
        <span>${esc(tx.description || "Nasiya savdo")}</span>
      </div>

      <div class="receipt-divider"></div>

      <div class="receipt-line receipt-total">
        <span>SUMMA:</span>
        <span>${money(tx.amount)}</span>
      </div>

      <div class="receipt-line" style="margin-top:6px; font-size:12px;">
        <span>Mijoz qoldiq qarzi:</span>
        <b>${money(bal)}</b>
      </div>

      <div class="receipt-divider"></div>

      <div style="text-align:center; font-size:11px; margin-top:10px;">
        ${esc(state.shop.footerNote || "Xaridingiz uchun rahmat!")}
      </div>

      <div class="receipt-barcode">
        ||||| | |||| || |||||| |
      </div>
      <div style="text-align:center; font-size:9px; color:#666;">NASIYA PRO BILAN CHOP ETILDI</div>
    </div>
  `;

  const footer = `
    <button class="btn-action outline" onclick="closeModal()">Yopish</button>
    <button class="btn-action primary" onclick="window.print()">
      <i class="fa-solid fa-print"></i> Chekni Chop Etish
    </button>
  `;

  showModal('<i class="fa-solid fa-receipt" style="color:var(--primary)"></i> Kassa Cheki', receiptHtml, footer);
}

function openQuickReceiptModal() {
  if (state.transactions.length === 0) {
    alert("Hozircha hech qanday amal mavjud emas!");
    return;
  }
  openReceiptModalForTx(state.transactions[0].id);
}

// Print Customer Statement (Akt Sverka)
function printCustomerStatement(customerId) {
  const c = getCustomer(customerId);
  if (!c) return;
  const history = state.transactions
    .filter(x => x.customerId === customerId)
    .sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || ""));

  const bal = getBalance(c.id);

  const rows = history.map((tx, idx) => `
    <tr style="border-bottom:1px solid #ddd;">
      <td style="padding:6px;">${idx + 1}</td>
      <td style="padding:6px;">${formatDateTime(tx.createdAt)}</td>
      <td style="padding:6px;">${esc(tx.description || "—")}</td>
      <td style="padding:6px; text-align:right;">${tx.type === "credit" ? money(tx.amount) : "—"}</td>
      <td style="padding:6px; text-align:right;">${tx.type === "payment" ? money(tx.amount) : "—"}</td>
    </tr>
  `).join("");

  const content = `
    <div class="receipt-paper" style="max-width:500px;">
      <div class="receipt-header">
        <h2 style="margin:0;font-size:16px;">${esc(state.shop.name)}</h2>
        <h4 style="margin:5px 0;">HISOB-KITOB AKT SVERKASI</h4>
        <div style="font-size:12px;">Mijoz: <b>${esc(c.name)}</b> | Tel: ${esc(c.phone || "—")}</div>
        <div style="font-size:11px;">Sana: ${new Date().toLocaleDateString("uz-UZ")}</div>
      </div>

      <table style="width:100%; border-collapse:collapse; font-size:11px; margin: 12px 0;">
        <thead>
          <tr style="background:#eee; text-align:left;">
            <th style="padding:6px;">#</th>
            <th style="padding:6px;">Sana</th>
            <th style="padding:6px;">Izoh</th>
            <th style="padding:6px; text-align:right;">Berildi</th>
            <th style="padding:6px; text-align:right;">To‘landi</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>

      <div class="receipt-divider"></div>
      <div class="receipt-line receipt-total">
        <span>YAKUNIY QARZ QOLDIG‘I:</span>
        <span>${money(bal)}</span>
      </div>

      <div style="display:flex; justify-content:space-between; margin-top:30px; font-size:11px;">
        <div>Do‘kon egasi: _________</div>
        <div>Mijoz imzosi: _________</div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn-action outline" onclick="closeModal()">Yopish</button>
    <button class="btn-action primary" onclick="window.print()">
      <i class="fa-solid fa-print"></i> Chop Etish
    </button>
  `;

  showModal('<i class="fa-solid fa-file-invoice" style="color:var(--primary)"></i> Akt Sverka', content, footer);
}

// --------------------------------------------------------------------------
// EXPORT & BACKUP TOOLS
// --------------------------------------------------------------------------
function exportToCSV() {
  sound.playClick();
  let csv = "ID,Mijoz Ismi,Telefon,Qoldiq Nasiya,Manzil,Izoh\n";
  state.customers.forEach(c => {
    const bal = getBalance(c.id);
    csv += `"${c.id}","${c.name.replace(/"/g, '""')}","${c.phone || ""}","${bal}","${(c.address || "").replace(/"/g, '""')}","${(c.note || "").replace(/"/g, '""')}"\n`;
  });

  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Nasiya_Hisobot_${todayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  toast("Excel (CSV) hisobot muvaffaqiyatli yuklab olindi!", "success");
}

function exportBackupJSON() {
  sound.playClick();
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const a = document.createElement("a");
  a.href = dataStr;
  a.download = `Nasiya_Zaxira_${todayStr()}.json`;
  a.click();
  toast("Zaxira nusxasi yuklandi!", "success");
}

function importBackupJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.customers && parsed.transactions) {
        state = parsed;
        save();
        render();
        toast("Zaxira ma’lumotlari muvaffaqiyatli tiklandi!", "success");
      } else {
        alert("Noto‘g‘ri zaxira fayl formati!");
      }
    } catch (err) {
      alert("Faylni o‘qishda xatolik yuz berdi!");
    }
  };
  reader.readAsText(file);
}

// --------------------------------------------------------------------------
// RENDER ROUTER & INITIALIZATION
// --------------------------------------------------------------------------
function render() {
  if (currentPage === "dashboard") renderDashboard();
  else if (currentPage === "customers") renderCustomers();
  else if (currentPage === "debts") renderDebts();
  else if (currentPage === "analytics") renderAnalytics();
  else if (currentPage === "settings") renderSettings();
}

window.addEventListener("online", () => {
  toast("Internet ulandi!", "success");
  render();
});

window.addEventListener("offline", () => {
  toast("Internet uzildi. Offline rejimda ishlashda davom etyapsiz.", "info");
  render();
});

// Keyboard shortcuts (Escape closes modals)
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Initial boot
render();
