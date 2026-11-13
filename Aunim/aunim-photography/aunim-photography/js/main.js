/* =========================================================
   AUNIM PHOTOGRAPHY — main.js
   Edit the CONFIG block below to update contact details.
   ========================================================= */

const CONFIG = {
  studioName: "Mahdiuzzaman Aunim Photography",
  email: "hello@aunimphotography.com",     // <-- replace with real inbox
  whatsappNumber: "4571364814",            // <-- replace with real number, digits only, country code first, no +
  phoneNumber: "+4571364814",              // <-- replace with real number, used for tel: link, keep the +
  instagram: "https://www.instagram.com/mahdiuzzamanaunim",
  facebook: "https://facebook.com/aunimphotography",
  threads: "https://threads.net/@aunim.visuals",

  /* Optional: fill these in to let the booking form send real,
     automatic emails (one to the studio, one auto-reply to the
     couple) with NO backend server needed. Free account at
     https://www.emailjs.com — see README for the 10-minute setup.
     Leave publicKey empty to keep using the mailto/WhatsApp fallback. */
  emailjs: {
    publicKey: "",
    serviceId: "",
    studioTemplateId: "",   // notifies Aunim
    clientTemplateId: "",   // auto-reply to the couple
  },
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
  initQuickContact();

  /* numeric-only fields — no letters/symbols */
  ["extraCosts"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => { el.value = el.value.replace(/[^0-9]/g, ""); });
  });
});

/* ---------------- quick-contact FAB (injected on every page) ---------------- */
function initQuickContact() {
  const wrap = document.createElement("div");
  wrap.className = "quick-contact";
  wrap.innerHTML = `
    <a class="qc-option qc-wa" href="https://wa.me/${CONFIG.whatsappNumber}" target="_blank" rel="noopener" aria-label="Message on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.87 9.87 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7-1.87-1.87-4.36-2.9-7-2.9zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.14.82.84-3.06-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.53 3.69-8.22 8.23-8.22 2.2 0 4.26.86 5.82 2.41a8.16 8.16 0 0 1 2.41 5.81c0 4.53-3.69 8.22-8.21 8.22z"/></svg>
    </a>
    <a class="qc-option qc-call" href="tel:${CONFIG.phoneNumber}" aria-label="Call">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.79.65 2.65a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.43-1.27a2 2 0 0 1 2.11-.45c.86.31 1.75.53 2.65.65A2 2 0 0 1 22 16.92z"/></svg>
    </a>
    <button class="qc-toggle" type="button" aria-label="Quick contact">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
    </button>
  `;
  document.body.appendChild(wrap);
  const toggle = wrap.querySelector(".qc-toggle");
  toggle.addEventListener("click", () => wrap.classList.toggle("is-open"));
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) wrap.classList.remove("is-open");
  });
}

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

/* ---------------- booking form / quote builder ---------------- */
const RATES = {
  photography: { label: "Bespoke Photography Coverage", rate: 1725, unit: "hour" },
  cinematography: { label: "Bespoke Cinematography Coverage", rate: 1500, unit: "hour" },
};
const ADDON_LABELS = {
  backup: "Backup for Lifetime",
  phonereel: "Phone Reel (ProRes 4K)",
  trailer: "Cinematic Trailer (Drone)",
};

function initBookingForm() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const overlay = document.getElementById("previewOverlay");
  const previewBox = document.getElementById("bookingPreview");
  const modalTitle = document.getElementById("previewModalTitle");
  const closeBtn = document.getElementById("previewClose");
  const emailBtn = document.getElementById("sendEmailBtn");
  const waBtn = document.getElementById("sendWaBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const editBtn = document.getElementById("editBtn");
  const submitBtn = document.getElementById("submitBtn");

  let lastData = null;
  const qty = { photography: 0, cinematography: 0 };

  /* ---- dynamic event dates ---- */
  const dateList = document.getElementById("dateList");
  const addDateBtn = document.getElementById("addDateBtn");
  addDateBtn?.addEventListener("click", () => {
    const row = document.createElement("div");
    row.className = "date-row";
    row.innerHTML = `<input type="date" name="eventDate[]"><button type="button" class="date-remove" aria-label="Remove date">&times;</button>`;
    dateList.appendChild(row);
    row.querySelector(".date-remove").addEventListener("click", () => row.remove());
  });

  /* ---- coverage hour steppers ---- */
  document.querySelectorAll("[data-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.step;
      const dir = parseInt(btn.dataset.dir, 10);
      qty[key] = Math.max(0, Math.min(24, qty[key] + dir));
      document.querySelector(`[data-qty="${key}"]`).textContent = qty[key];
      updateTotal();
    });
  });

  const addonInputs = document.querySelectorAll("[data-addon]");
  const deliveryInputs = document.querySelectorAll("[data-delivery]");
  const extraCostsInput = document.getElementById("extraCosts");
  addonInputs.forEach((el) => el.addEventListener("change", updateTotal));
  deliveryInputs.forEach((el) => el.addEventListener("change", updateTotal));
  extraCostsInput?.addEventListener("input", updateTotal);

  function calcTotal() {
    let total = qty.photography * RATES.photography.rate + qty.cinematography * RATES.cinematography.rate;
    addonInputs.forEach((el) => { if (el.checked) total += parseFloat(el.dataset.price) || 0; });
    deliveryInputs.forEach((el) => { if (el.checked) total += parseFloat(el.dataset.price) || 0; });
    total += parseFloat(extraCostsInput?.value) || 0;
    return total;
  }

  function updateTotal() {
    const total = calcTotal();
    const el = document.getElementById("totalDisplay");
    if (el) el.textContent = `${total.toLocaleString("en-US")} DKK`;
  }
  updateTotal();

  /* ---- collect + format ---- */
  function collectData() {
    const fd = new FormData(form);
    const dates = fd.getAll("eventDate[]").filter(Boolean);
    const selectedAddons = [];
    addonInputs.forEach((el) => { if (el.checked) selectedAddons.push({ label: ADDON_LABELS[el.dataset.addon], price: parseFloat(el.dataset.price) }); });
    let deliveryLabel = "Regular Delivery (Free)";
    deliveryInputs.forEach((el) => {
      if (el.checked) deliveryLabel = parseFloat(el.dataset.price) > 0 ? "Express Delivery (5–7 days)" : "Regular Delivery (4–6 weeks)";
    });

    return {
      brideName: fd.get("brideName")?.trim() || "",
      groomName: fd.get("groomName")?.trim() || "",
      email: fd.get("email")?.trim() || "",
      phone: `${fd.get("phoneCode") || ""} ${fd.get("phone") || ""}`.trim(),
      address: fd.get("address")?.trim() || "",
      postalCode: fd.get("postalCode")?.trim() || "",
      nationality: fd.get("nationality")?.trim() || "",
      country: fd.get("country") || "",
      dates,
      photographyHours: qty.photography,
      cinematographyHours: qty.cinematography,
      addons: selectedAddons,
      delivery: deliveryLabel,
      extraCosts: parseFloat(extraCostsInput?.value) || 0,
      venueLocation: fd.get("venueLocation")?.trim() || "",
      startTime: fd.get("startTime") || "",
      message: fd.get("message")?.trim() || "",
      signature: fd.get("signature")?.trim() || "",
      agreeTerms: !!form.elements["agreeTerms"]?.checked,
      total: calcTotal(),
    };
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  function coupleNames(data) {
    const names = [data.brideName, data.groomName].filter(Boolean).join(" & ");
    return names || data.email || "New Couple";
  }

  function renderPreview(data) {
    previewBox.innerHTML = "";
    const rows = [
      ["Couple", coupleNames(data)],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Address", [data.address, data.postalCode].filter(Boolean).join(", ") || "—"],
      ["Nationality", data.nationality || "—"],
      ["Country", data.country || "—"],
      ["Event Date(s)", data.dates.length ? data.dates.join(", ") : "—"],
      ["Photography Coverage", `${data.photographyHours} hour(s) — ${(data.photographyHours * RATES.photography.rate).toLocaleString("en-US")} DKK`],
      ["Cinematography Coverage", `${data.cinematographyHours} hour(s) — ${(data.cinematographyHours * RATES.cinematography.rate).toLocaleString("en-US")} DKK`],
      ["Add-Ons", data.addons.length ? data.addons.map(a => `${a.label} (${a.price.toLocaleString("en-US")} DKK)`).join(", ") : "None"],
      ["Delivery", data.delivery],
      ["Additional Costs", `${data.extraCosts.toLocaleString("en-US")} DKK`],
      ["Venue", data.venueLocation || "—"],
      ["Start Time", data.startTime || "—"],
      ["Your Plan", data.message || "—"],
      ["Signature", data.signature || "—"],
    ];
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "p-row";
      row.innerHTML = `<span>${label}</span><span>${escapeHtml(value)}</span>`;
      previewBox.appendChild(row);
    });
    const totalRow = document.createElement("div");
    totalRow.className = "p-row";
    totalRow.style.borderBottom = "none";
    totalRow.style.paddingTop = "16px";
    totalRow.innerHTML = `<span style="font-size:1rem; color:var(--coffee-deep)">Estimated Total</span><span style="font-family:var(--font-display); font-size:1.3rem; color:var(--teal-deep)">${data.total.toLocaleString("en-US")} DKK</span>`;
    previewBox.appendChild(totalRow);
  }

  function buildMessageText(data) {
    return [
      `Booking Agreement — ${CONFIG.studioName}`,
      "",
      `Couple: ${coupleNames(data)}`,
      `Bride: ${data.brideName || "—"}`,
      `Groom: ${data.groomName || "—"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Address: ${data.address}, ${data.postalCode}`,
      `Nationality: ${data.nationality}`,
      `Country: ${data.country}`,
      `Event Date(s): ${data.dates.join(", ") || "—"}`,
      "",
      `Photography Coverage: ${data.photographyHours} hour(s)`,
      `Cinematography Coverage: ${data.cinematographyHours} hour(s)`,
      `Add-Ons: ${data.addons.map(a => a.label).join(", ") || "None"}`,
      `Delivery: ${data.delivery}`,
      `Additional Costs: ${data.extraCosts} DKK`,
      `Estimated Total: ${data.total.toLocaleString("en-US")} DKK`,
      "",
      `Venue: ${data.venueLocation || "—"}`,
      `Start Time: ${data.startTime || "—"}`,
      "",
      `Plan:`,
      data.message || "—",
      "",
      `Digital Signature: ${data.signature || "—"}`,
      `Agreed to Terms: ${data.agreeTerms ? "Yes" : "No"}`,
    ].join("\n");
  }

  function openModal(mode) {
    if (modalTitle) modalTitle.textContent = mode === "submitted" ? "Agreement Submitted" : "Here's what will be sent";
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* ---- Preview Agreement (read-only look, no sending) ---- */
  const previewBtn = document.getElementById("previewBtn");
  previewBtn?.addEventListener("click", () => {
    if (!form.reportValidity()) return;
    lastData = collectData();
    renderPreview(lastData);
    openModal("preview");
  });

  closeBtn?.addEventListener("click", closeModal);
  editBtn?.addEventListener("click", closeModal);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

  emailBtn?.addEventListener("click", () => {
    if (!lastData) return;
    const subject = encodeURIComponent(`Wedding Booking Agreement — ${coupleNames(lastData)}`);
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

  /* ---- Submit Agreement (real send: studio email + auto-reply) ---- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const signatureEl = document.getElementById("signature");
    const agreeEl = document.getElementById("agreeTerms");
    if (!signatureEl.value.trim()) {
      signatureEl.focus();
      showToast("Please type your full name as your digital signature.");
      return;
    }
    if (!agreeEl.checked) {
      agreeEl.focus();
      showToast("Please agree to the terms & conditions to submit.");
      return;
    }

    lastData = collectData();
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting…";

    const sent = await trySendViaEmailJS(lastData);

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Agreement";

    renderPreview(lastData);
    openModal("submitted");

    if (sent) {
      showToast("Agreement submitted — a confirmation has been emailed to you.");
    } else {
      // Fallback: open the studio's mail app pre-filled, since no
      // EmailJS keys are configured yet (see README).
      const subject = encodeURIComponent(`Wedding Booking Agreement — ${coupleNames(lastData)}`);
      const body = encodeURIComponent(buildMessageText(lastData));
      window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email app to send the agreement to the studio…");
    }
  });
}

/* Sends via EmailJS (https://www.emailjs.com) if CONFIG.emailjs is filled
   in — one email to the studio, one auto-reply to the couple. Returns
   true if both sent successfully, false if EmailJS isn't configured or
   a send fails, so the caller can fall back to mailto. */
async function trySendViaEmailJS(data) {
  const cfg = CONFIG.emailjs;
  if (!cfg.publicKey || !cfg.serviceId || !cfg.studioTemplateId) return false;
  if (typeof window.emailjs === "undefined") return false;

  const templateParams = {
    couple_name: [data.brideName, data.groomName].filter(Boolean).join(" & "),
    bride_name: data.brideName,
    groom_name: data.groomName,
    email: data.email,
    phone: data.phone,
    address: data.address,
    postal_code: data.postalCode,
    nationality: data.nationality,
    country: data.country,
    event_dates: data.dates.join(", "),
    photography_hours: data.photographyHours,
    cinematography_hours: data.cinematographyHours,
    addons: data.addons.map((a) => a.label).join(", ") || "None",
    delivery: data.delivery,
    extra_costs: data.extraCosts,
    total: `${data.total.toLocaleString("en-US")} DKK`,
    venue: data.venueLocation,
    start_time: data.startTime,
    message: data.message,
    signature: data.signature,
  };

  try {
    window.emailjs.init(cfg.publicKey);
    await window.emailjs.send(cfg.serviceId, cfg.studioTemplateId, templateParams);
    if (cfg.clientTemplateId) {
      await window.emailjs.send(cfg.serviceId, cfg.clientTemplateId, templateParams);
    }
    return true;
  } catch (err) {
    console.error("EmailJS send failed:", err);
    return false;
  }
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
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function downloadBookingPdf(data) {
  if (typeof window.jspdf === "undefined") {
    showToast("Could not load PDF library — check your connection.");
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const coffee = [46, 31, 22];
  const teal = [44, 102, 96];
  const beige = [241, 228, 208];
  const couple = [data.brideName, data.groomName].filter(Boolean).join(" & ") || "New Couple";

  doc.setFillColor(...beige);
  doc.rect(0, 0, 595, 842, "F");

  doc.setFillColor(...coffee);
  doc.rect(0, 0, 595, 110, "F");
  doc.setTextColor(251, 246, 238);
  doc.setFont("times", "italic");
  doc.setFontSize(24);
  doc.text("Mahdiuzzaman Aunim", 48, 56);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("PHOTOGRAPHY — BOOKING AGREEMENT", 48, 78);

  doc.setTextColor(...coffee);
  doc.setFont("times", "normal");
  doc.setFontSize(15);
  doc.text(`Agreement for ${couple}`, 48, 148);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  let y = 178;
  const rows = [
    ["Email", data.email],
    ["Phone", data.phone],
    ["Address", `${data.address}, ${data.postalCode}`],
    ["Nationality / Country", `${data.nationality} / ${data.country}`],
    ["Event Date(s)", data.dates.join(", ") || "—"],
    ["Photography Coverage", `${data.photographyHours} hour(s)`],
    ["Cinematography Coverage", `${data.cinematographyHours} hour(s)`],
    ["Add-Ons", data.addons.map((a) => a.label).join(", ") || "None"],
    ["Delivery", data.delivery],
    ["Additional Costs", `${data.extraCosts} DKK`],
    ["Venue", data.venueLocation || "—"],
    ["Start Time", data.startTime || "—"],
  ];
  rows.forEach(([label, value]) => {
    doc.setTextColor(...teal);
    doc.setFont("helvetica", "bold");
    doc.text(label.toUpperCase(), 48, y);
    doc.setTextColor(...coffee);
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(String(value || "—"), 300);
    doc.text(lines, 240, y);
    doc.setDrawColor(200, 180, 150);
    doc.line(48, y + 8, 547, y + 8);
    y += 26 + (lines.length - 1) * 12;
  });

  y += 8;
  doc.setTextColor(...teal);
  doc.setFont("helvetica", "bold");
  doc.text("PLAN", 48, y);
  y += 16;
  doc.setTextColor(...coffee);
  doc.setFont("helvetica", "normal");
  const msgLines = doc.splitTextToSize(data.message || "—", 500);
  doc.text(msgLines, 48, y);
  y += msgLines.length * 13 + 20;

  doc.setFillColor(...coffee);
  doc.rect(48, y, 499, 40, "F");
  doc.setTextColor(251, 246, 238);
  doc.setFont("times", "normal");
  doc.setFontSize(15);
  doc.text(`Estimated Total:  ${data.total.toLocaleString("en-US")} DKK`, 60, y + 26);
  y += 60;

  doc.setTextColor(...coffee);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Digital Signature: ${data.signature || "—"}`, 48, y);
  y += 16;
  doc.text(`Agreed to Terms & Conditions: ${data.agreeTerms ? "Yes" : "No"}`, 48, y);

  doc.setFontSize(8.5);
  doc.setTextColor(120, 100, 80);
  doc.text(
    "This document reflects the details submitted through the booking form and is confirmed once countersigned by the studio.",
    48,
    800
  );

  doc.save(`booking-agreement-${couple.replace(/\s+/g, "-").toLowerCase()}.pdf`);
  showToast("Agreement downloaded.");
}
