/* =========================================================
   聚鵬能源 × 星曜翔能源 — 網站互動腳本
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("siteHeader");
  var backTop = document.querySelector(".back-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 30);
    if (backTop) backTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    });
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Tabs (施工流程) ---------- */
  var tabFlatBtn = document.getElementById("tabFlatBtn");
  var tabSteelBtn = document.getElementById("tabSteelBtn");
  var tabFlat = document.getElementById("tabFlat");
  var tabSteel = document.getElementById("tabSteel");
  function switchTab(showFlat) {
    if (!tabFlat || !tabSteel) return;
    tabFlat.classList.toggle("hidden", !showFlat);
    tabSteel.classList.toggle("hidden", showFlat);
    tabFlatBtn.classList.toggle("active", showFlat);
    tabSteelBtn.classList.toggle("active", !showFlat);
    tabFlatBtn.setAttribute("aria-selected", String(showFlat));
    tabSteelBtn.setAttribute("aria-selected", String(!showFlat));
  }
  if (tabFlatBtn && tabSteelBtn) {
    tabFlatBtn.addEventListener("click", function () { switchTab(true); });
    tabSteelBtn.addEventListener("click", function () { switchTab(false); });
  }

  /* ---------- FAQ: 同時只展開一則 ---------- */
  var faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.querySelectorAll("details").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        faqList.querySelectorAll("details[open]").forEach(function (o) {
          if (o !== d) o.removeAttribute("open");
        });
      });
    });
  }

  /* ---------- 租金試算器 ----------
     模型（與 PPT 第19頁一致）：
     gen(n) = cap × yield × (1 - deg×(n-1))   （線性衰減，與 PPT 試算表一致）
     rev(n) = gen(n) × price
     rent(n)= rev(n) × ratio%
  ----------------------------------------- */
  var els = {
    cap: document.getElementById("capInput"),
    yield: document.getElementById("yieldInput"),
    price: document.getElementById("priceInput"),
    deg: document.getElementById("degInput"),
    rent: document.getElementById("rentRange"),
    rentLabel: document.getElementById("rentLabel"),
    capBadge: document.getElementById("capBadge"),
    rGen1: document.getElementById("rGen1"),
    rDaily: document.getElementById("rDaily"),
    rRev1: document.getElementById("rRev1"),
    rRent1: document.getElementById("rRent1"),
    rGenTotal: document.getElementById("rGenTotal"),
    rRevTotal: document.getElementById("rRevTotal"),
    rRentTotal: document.getElementById("rRentTotal"),
    chart: document.getElementById("rentChart")
  };

  var fmt = function (n) { return Math.round(n).toLocaleString("zh-TW"); };
  var rents = [];

  function calc() {
    if (!els.cap || !els.chart) return;
    var cap = Math.max(0, parseFloat(els.cap.value) || 0);
    var yld = Math.max(0, parseFloat(els.yield.value) || 0);
    var price = Math.max(0, parseFloat(els.price.value) || 0);
    var deg = Math.min(100, Math.max(0, parseFloat(els.deg.value) || 0)) / 100;
    var ratio = (parseFloat(els.rent.value) || 0) / 100;

    rents = [];
    var genU = 0, revU = 0;
    for (var n = 0; n < 20; n++) {
      var gU = Math.max(0, cap * yld * (1 - deg * n));
      var rev = Math.round(gU * price);
      var rent = Math.round(rev * ratio);
      rents.push(rent);
      genU += gU; revU += gU * price;
    }
    var genTotal = Math.round(genU);
    var revTotal = Math.round(revU);
    var rentTotal = Math.round(revU * ratio);

    els.rentLabel.textContent = (parseFloat(els.rent.value) || 0) + "%";
    els.capBadge.textContent = cap.toLocaleString("zh-TW") + " kW";
    els.rGen1.textContent = fmt(rents.length ? Math.round(cap * yld) : 0) + " kWh";
    els.rDaily.textContent = fmt(Math.round(cap * yld / 365)) + " kWh/日";
    els.rRev1.textContent = "$" + fmt(Math.round(cap * yld * price));
    els.rRent1.textContent = "$" + fmt(rents[0] || 0) + " /年";
    els.rGenTotal.textContent = fmt(genTotal) + " kWh";
    els.rRevTotal.textContent = "$" + fmt(revTotal);
    els.rRentTotal.textContent = "$" + fmt(rentTotal);

    drawChart();
  }

  function drawChart() {
    var canvas = els.chart;
    if (!canvas) return;
    var dpr = window.devicePixelRatio || 1;
    var cssW = canvas.clientWidth || 500;
    var cssH = 150;
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    var max = Math.max.apply(null, rents.concat([1]));
    var padB = 26, padT = 8;
    var plotH = cssH - padB - padT;
    var slot = cssW / 20;
    var barW = Math.min(slot * 0.62, 34);

    // baseline
    ctx.strokeStyle = "#E4EAF2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cssH - padB + .5);
    ctx.lineTo(cssW, cssH - padB + .5);
    ctx.stroke();

    for (var i = 0; i < 20; i++) {
      var h = Math.max(2, (rents[i] / max) * plotH);
      var x = i * slot + (slot - barW) / 2;
      var y = cssH - padB - h;

      var grad = ctx.createLinearGradient(0, y, 0, cssH - padB);
      if (i === 0) { grad.addColorStop(0, "#FFB84D"); grad.addColorStop(1, "#F5A623"); }
      else { grad.addColorStop(0, "#123C74"); grad.addColorStop(1, "#0B1F3A"); }
      ctx.fillStyle = grad;

      var r = Math.min(4, barW / 2);
      ctx.beginPath();
      ctx.moveTo(x, cssH - padB);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.lineTo(x + barW - r, y);
      ctx.arcTo(x + barW, y, x + barW, y + r, r);
      ctx.lineTo(x + barW, cssH - padB);
      ctx.closePath();
      ctx.fill();

      // year labels: 第1年 / 第10年 / 第20年
      if (i === 0 || i === 9 || i === 19) {
        ctx.fillStyle = "#5B6B7F";
        ctx.font = "11px 'Noto Sans TC', sans-serif";
        ctx.textAlign = i === 0 ? "left" : (i === 19 ? "right" : "center");
        var lx = i === 0 ? x : (i === 19 ? x + barW : x + barW / 2);
        ctx.fillText("第" + (i + 1) + "年", lx, cssH - 8);
      }
    }

    // value label for first bar
    if (rents[0]) {
      ctx.fillStyle = "#E08E00";
      ctx.font = "700 12px 'Noto Sans TC', sans-serif";
      ctx.textAlign = "left";
      var bx = slot / 2;
      var by = cssH - padB - (rents[0] / max) * plotH - 6;
      ctx.fillText("$" + fmt(rents[0]), Math.max(4, bx - 10), Math.max(12, by));
    }
  }

  ["cap", "yield", "price", "deg", "rent"].forEach(function (k) {
    if (els[k]) els[k].addEventListener("input", calc);
  });
  window.addEventListener("resize", function () { drawChart(); });
  calc();

  /* ---------- Contact form ----------
     預設以 mailto 送出；若已設定 FORM_ENDPOINT（如 Formspree），則改用 POST。
  ----------------------------------------- */
  var FORM_ENDPOINT = ""; // 例："https://formspree.io/f/你的ID"
  var CONTACT_EMAIL = "service@example.com"; // ← 請替換為正式信箱

  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = f["name"].value.trim();
      var phone = f["phone"].value.trim();
      if (!name || !phone) {
        status.textContent = "請填寫姓名與電話，方便我們與您聯繫。";
        status.className = "form-status err";
        return;
      }
      var subject = "【免費場勘評估】" + name + "（" + f["building"].value + "）";
      var body =
        "姓名：" + name + "\n" +
        "電話：" + phone + "\n" +
        "E-mail：" + (f["email"].value.trim() || "—") + "\n" +
        "建物類型：" + f["building"].value + "\n" +
        "屋頂面積：" + (f["area"].value.trim() || "—") + " 坪\n" +
        "留言：" + (f["message"].value.trim() || "—");

      if (FORM_ENDPOINT) {
        status.textContent = "送出中…";
        status.className = "form-status";
        fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: name, phone: phone, email: f["email"].value.trim(),
            building: f["building"].value, area: f["area"].value.trim(),
            message: f["message"].value.trim()
          })
        }).then(function (r) {
          if (!r.ok) throw new Error("bad status");
          status.textContent = "✓ 已收到您的諮詢，我們將盡快與您聯繫！";
          status.className = "form-status ok";
          form.reset();
        }).catch(function () {
          window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
          status.textContent = "已開啟您的郵件程式，請確認寄出。";
          status.className = "form-status ok";
        });
      } else {
        window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        status.textContent = "已開啟您的郵件程式，請確認寄出。";
        status.className = "form-status ok";
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
