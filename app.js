/* TRONS⚡ Barbería — interacciones */
(function () {
  "use strict";

  /* ---------- DATA: Servicios (según Booksy) ---------- */
  const SERVICES = [
    { name: "Corte de cabello",            desc: "Asesoramiento, lavado y acabado.",                  time: "40 min", price: "17,50 €" },
    { name: "Corte + Barba",               desc: "El combo TRONS: corte completo y barba perfilada.", time: "1 h",    price: "25,00 €" },
    { name: "Corte + Barba premium",       desc: "Con toalla caliente y ritual de afeitado.",         time: "50 min", price: "21,50 €" },
    { name: "Arreglo de barba",            desc: "Perfilado, recorte y aceites.",                     time: "20 min", price: "12,50 €" },
    { name: "Afeitado a navaja",           desc: "Clásico, con toalla caliente.",                     time: "20 min", price: "10,50 €" },
    { name: "Corte jubilados",             desc: "Tarifa especial.",                                  time: "30 min", price: "15,00 €" },
    { name: "Corte infantil",             desc: "Menores de 12 años.",                               time: "30 min", price: "13,50 €" },
    { name: "Cejas",                       desc: "Perfilado a navaja.",                               time: "10 min", price: "5,00 €"  },
  ];

  /* ---------- DATA: Reseñas (Booksy, verificadas) ---------- */
  const REVIEWS = [
    { text: "10/10. Levy un crack.",               name: "Guillem",   svc: "Corte de cabello", staff: "Levy Peralta ⚡" },
    { text: "El mejor.",                            name: "Guillermo", svc: "Corte jubilados",  staff: "Levy Peralta ⚡" },
    { text: "Excelente, justo lo que pedí.",        name: "Juan José", svc: "Corte de cabello", staff: "millonescutz"    },
    { text: "Espectacular como siempre.",           name: "Marc",      svc: "Corte de cabello", staff: "Levy Peralta ⚡" },
  ];

  /* ---------- DATA: Horarios (placeholder — confirmar) ---------- */
  const HOURS = [
    { d: "Lunes",     h: "Cerrado",        closed: true },
    { d: "Martes",    h: "09:30 – 20:00" },
    { d: "Miércoles", h: "09:30 – 20:00" },
    { d: "Jueves",    h: "09:30 – 20:00" },
    { d: "Viernes",   h: "09:30 – 20:00" },
    { d: "Sábado",    h: "09:00 – 14:00" },
    { d: "Domingo",   h: "Cerrado",        closed: true },
  ];

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- render servicios ---------- */
  const svcWrap = document.getElementById("services");
  if (svcWrap) {
    SERVICES.forEach((s, i) => {
      const row = el("div", "svc-row reveal");
      row.innerHTML =
        '<span class="svc-i">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div><span class="svc-name">' + s.name + '</span><span class="svc-desc">' + s.desc + "</span></div>" +
        '<span class="svc-time">' + s.time + "</span>" +
        '<span class="svc-price">' + s.price + "</span>";
      svcWrap.appendChild(row);
    });
  }

  /* ---------- render reseñas ---------- */
  const revWrap = document.getElementById("reviews");
  if (revWrap) {
    REVIEWS.forEach((r) => {
      const c = el("article", "review reveal");
      c.innerHTML =
        '<span class="r-stars">★★★★★</span>' +
        '<p class="r-text">“' + r.text + '”</p>' +
        '<div class="r-meta"><span class="r-name">' + r.name + '</span><span class="r-svc">' + r.staff + "</span></div>";
      revWrap.appendChild(c);
    });
  }

  /* ---------- render horarios ---------- */
  const hoursWrap = document.getElementById("hours");
  if (hoursWrap) {
    const todayIdx = (new Date().getDay() + 6) % 7; // 0 = Lunes
    HOURS.forEach((row, i) => {
      const hr = el("div", "hr" + (i === todayIdx ? " today" : ""));
      hr.innerHTML = '<span class="d">' + row.d + (i === todayIdx ? " · Hoy" : "") + '</span><span class="h">' + row.h + "</span>";
      hoursWrap.appendChild(hr);
    });
  }

  /* ---------- nav scroll + burger ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => { if (nav) nav.classList.toggle("scrolled", window.scrollY > 24); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.getElementById("burger");
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  /* ---------- rotador de fotos del hero (fundido + autoplay) ---------- */
  const rotators = [];
  function initRotators() {
    document.querySelectorAll(".rotator").forEach((rot) => {
      const slides = Array.from(rot.querySelectorAll(".rot-slide"));
      if (!slides.length) return;
      const dotsWrap = document.getElementById(rot.dataset.dots || "rot-dots");
      const dots = [];
      let i = 0, timer = null;
      const DUR = 4400;

      function paint() {
        slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
        dots.forEach((d, k) => d.classList.toggle("on", k === i));
      }
      function go(n, manual) { i = (n + slides.length) % slides.length; paint(); if (manual) { stop(); start(); } }
      function start() { if (slides.length < 2) return; stop(); timer = setInterval(() => go(i + 1), DUR); }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }

      if (dotsWrap) {
        slides.forEach((s, idx) => {
          const b = el("button", idx === 0 ? "on" : "");
          b.type = "button";
          b.setAttribute("aria-label", "Ver foto " + (idx + 1));
          b.addEventListener("click", () => go(idx, true));
          dotsWrap.appendChild(b);
          dots.push(b);
        });
      }
      paint();
      rotators.push({ start, stop });
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && !document.documentElement.classList.contains("no-anim")) start();
    });
  }
  initRotators();
  window.__setRotation = (on) => rotators.forEach((r) => (on ? r.start() : r.stop()));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  const armReveals = () =>
    document.querySelectorAll(".reveal:not(.in)").forEach((n, i) => {
      n.style.transitionDelay = Math.min(i % 6, 5) * 0.05 + "s";
      io.observe(n);
    });
  armReveals();
  window.__armReveals = armReveals; // hero swap re-arms

  /* ---------- year ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
