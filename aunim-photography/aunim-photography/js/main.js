/* =========================================================
   AUNIM PHOTOGRAPHY — main.js
   Edit the CONFIG block below to update contact details.
   ========================================================= */

const CONFIG = {
  studioName: "Mahdiuzzaman Aunim Photography",
  email: "hello@aunimphotography.com",     // <-- replace with real inbox
  whatsappNumber: "4571364814",            // <-- replace with real number, digits only, country code first, no +
  instagram: "https://www.instagram.com/mahdiuzzamanaunim",
  facebook: "https://facebook.com/aunimphotography",
  threads: "https://threads.net/@aunim.visuals",
};

/* ---------------- header + nav ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        toggle.classList.remove("is-open");
        document.body.style.overflow = "";
      })
    );
  }

  /* reveal-on-scroll */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* footer year */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* wire up socials + whatsapp + email wherever placeholders exist */
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.href = `https://wa.me/${CONFIG.whatsappNumber}`;
  });
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.href = `mailto:${CONFIG.email}`;
    if (el.dataset.emailText === "true") el.textContent = CONFIG.email;
  });
  document.querySelectorAll("[data-ig-link]").forEach((el) => (el.href = CONFIG.instagram));
  document.querySelectorAll("[data-fb-link]").forEach((el) => (el.href = CONFIG.facebook));
  document.querySelectorAll("[data-threads-link]").forEach((el) => (el.href = CONFIG.threads));

  initPortfolioFilters();
  initCurrencyConverter();
  initBookingForm();

  /* guest count — digits only, no letters/symbols */
  const guestsInput = document.getElementById("guests");
  if (guestsInput) {
    guestsInput.addEventListener("input", () => {
      guestsInput.value = guestsInput.value.replace(/[^0-9]/g, "");
    });
  }
});

/* ---------------- missing-image fallback ---------------- */
function handlePhotoError(imgEl) {
  const wrap = imgEl.closest(".photo");
  if (wrap) wrap.classList.add("img-missing");
}

/* ---------------- portfolio filters ---------------- */
function initPortfolioFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".portfolio-item");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      items.forEach((item) => {
        const match = cat === "all" || item.dataset.category === cat;
        item.classList.toggle("hide", !match);
      });
    });
  });
}

/* ---------------- currency converter ---------------- */
/* Base package prices are stored in USD. */
const PACKAGES_USD = {
  intimate: { name: "The Intimate Story", price: 1200 },
  signature: { name: "The Signature Day", price: 2200 },
  editorial: { name: "The Editorial Feature", price: 3400 },
};

const FALLBACK_RATES = { USD: 1, DKK: 6.9, EUR: 0.92, GBP: 0.79, BDT: 118.5 };
const CURRENCY_SYMBOLS = { USD: "$", DKK: "kr", EUR: "€", GBP: "£", BDT: "৳" };

let currentRates = { ...FALLBACK_RATES };

async function fetchRates() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error("rate fetch failed");
    const data = await res.json();
    if (data && data.rates) {
      currentRates = {
        USD: 1,
        DKK: data.rates.DKK || FALLBACK_RATES.DKK,
        EUR: data.rates.EUR || FALLBACK_RATES.EUR,
        GBP: data.rates.GBP || FALLBACK_RATES.GBP,
        BDT: data.rates.BDT || FALLBACK_RATES.BDT,
      };
      return true;
    }
  } catch (e) {
    /* silently fall back to static rates below */
  }
  return false;
}

function formatMoney(amountUsd, currency) {
  const rate = currentRates[currency] ?? 1;
  const converted = amountUsd * rate;
  const rounded =
    currency === "BDT" || currency === "DKK"
      ? Math.round(converted / 10) * 10
      : Math.round(converted);
  return `${CURRENCY_SYMBOLS[currency]} ${rounded.toLocaleString("en-US")}`;
}

function paintPrices(currency) {
  document.querySelectorAll("[data-price-usd]").forEach((el) => {
    const usd = parseFloat(el.dataset.priceUsd);
    el.textContent = formatMoney(usd, currency);
  });
}

async function initCurrencyConverter() {
  const select = document.getElementById("currencySelect");
  const status = document.getElementById("rateStatus");
  if (!select) return;

  paintPrices(select.value || "USD");
  if (status) status.textContent = "Showing approximate rates…";

  const live = await fetchRates();
  paintPrices(select.value || "USD");
  if (status) {
    status.textContent = live
      ? "Live exchange rates · updated just now"
      : "Approximate exchange rates (offline)";
  }

  select.addEventListener("change", () => paintPrices(select.value));
}

/* ---------------- booking form ---------------- */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const overlay = document.getElementById("previewOverlay");
  const previewBox = document.getElementById("bookingPreview");
  const closeBtn = document.getElementById("previewClose");
  const emailBtn = document.getElementById("sendEmailBtn");
  const waBtn = document.getElementById("sendWaBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const editBtn = document.getElementById("editBtn");

  let lastData = null;

  const fieldRows = [
    ["name", "Full Name"],
    ["email", "Email"],
    ["phone", "Phone / WhatsApp"],
    ["eventDate", "Wedding / Event Date"],
    ["location", "Venue / City"],
    ["package", "Package"],
    ["guests", "Estimated Guests"],
    ["message", "Message"],
  ];

  function collectData() {
    const data = {};
    fieldRows.forEach(([key]) => {
      const el = form.elements[key];
      data[key] = el ? el.value.trim() : "";
    });
    return data;
  }

  function packageLabel(value) {
    const map = {
      intimate: "The Intimate Story",
      signature: "The Signature Day",
      editorial: "The Editorial Feature",
      unsure: "Not sure yet / need guidance",
    };
    return map[value] || value || "—";
  }

  function renderPreview(data) {
    previewBox.innerHTML = "";
    const rows = [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone / WhatsApp", data.phone],
      ["Event Date", data.eventDate || "—"],
      ["Venue / City", data.location || "—"],
      ["Package", packageLabel(data.package)],
      ["Guests", data.guests || "—"],
      ["Message", data.message || "—"],
    ];
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "p-row";
      row.innerHTML = `<span>${label}</span><span>${escapeHtml(value)}</span>`;
      previewBox.appendChild(row);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  function buildMessageText(data) {
    return [
      `New Booking Inquiry — ${CONFIG.studioName}`,
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Event Date: ${data.eventDate || "—"}`,
      `Venue / City: ${data.location || "—"}`,
      `Package: ${packageLabel(data.package)}`,
      `Estimated Guests: ${data.guests || "—"}`,
      "",
      `Message:`,
      data.message || "—",
    ].join("\n");
  }

  function openModal() {
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    lastData = collectData();
    renderPreview(lastData);
    openModal();
  });

  closeBtn?.addEventListener("click", closeModal);
  editBtn?.addEventListener("click", closeModal);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  emailBtn?.addEventListener("click", () => {
    if (!lastData) return;
    const subject = encodeURIComponent(
      `Wedding Booking Inquiry — ${lastData.name || "New Couple"}`
    );
    const body = encodeURIComponent(buildMessageText(lastData));
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email app…");
  });

  waBtn?.addEventListener("click", () => {
    if (!lastData) return;
    const text = encodeURIComponent(buildMessageText(lastData));
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, "_blank");
  });

  downloadBtn?.addEventListener("click", () => {
    if (!lastData) return;
    downloadBookingPdf(lastData);
  });
}

function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function downloadBookingPdf(data) {
  const map = {
    intimate: "The Intimate Story",
    signature: "The Signature Day",
    editorial: "The Editorial Feature",
    unsure: "Not sure yet / need guidance",
  };
  const packageLabel = map[data.package] || data.package || "—";

  if (typeof window.jspdf === "undefined") {
    showToast("Could not load PDF library — check your connection.");
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const coffee = [46, 31, 22];
  const teal = [44, 102, 96];
  const beige = [241, 228, 208];

  doc.setFillColor(...beige);
  doc.rect(0, 0, 595, 842, "F");

  doc.setFillColor(...coffee);
  doc.rect(0, 0, 595, 120, "F");
  doc.setTextColor(251, 246, 238);
  doc.setFont("times", "italic");
  doc.setFontSize(26);
  doc.text("Mahdiuzzaman Aunim", 48, 60);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("PHOTOGRAPHY — BOOKING SUMMARY", 48, 82);

  doc.setTextColor(...coffee);
  doc.setFont("times", "normal");
  doc.setFontSize(16);
  doc.text("Booking Inquiry Preview", 48, 160);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  let y = 195;
  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone],
    ["Event Date", data.eventDate || "—"],
    ["Venue / City", data.location || "—"],
    ["Package", packageLabel],
    ["Estimated Guests", data.guests || "—"],
  ];
  rows.forEach(([label, value]) => {
    doc.setTextColor(...teal);
    doc.setFont("helvetica", "bold");
    doc.text(label.toUpperCase(), 48, y);
    doc.setTextColor(...coffee);
    doc.setFont("helvetica", "normal");
    doc.text(String(value || "—"), 220, y);
    doc.setDrawColor(200, 180, 150);
    doc.line(48, y + 10, 547, y + 10);
    y += 34;
  });

  doc.setTextColor(...teal);
  doc.setFont("helvetica", "bold");
  doc.text("MESSAGE", 48, y);
  y += 18;
  doc.setTextColor(...coffee);
  doc.setFont("helvetica", "normal");
  const msgLines = doc.splitTextToSize(data.message || "—", 500);
  doc.text(msgLines, 48, y);
  y += msgLines.length * 14 + 30;

  doc.setFontSize(9);
  doc.setTextColor(120, 100, 80);
  doc.text(
    "This is a preview of your inquiry, not a confirmed booking. We'll follow up by email or WhatsApp shortly.",
    48,
    780
  );

  doc.save(`booking-preview-${(data.name || "inquiry").replace(/\s+/g, "-").toLowerCase()}.pdf`);
  showToast("Booking summary downloaded.");
}
