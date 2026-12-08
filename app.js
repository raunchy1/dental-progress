// Dental Progress — interactions
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "39078383321"; // Terralba clinic line
  var CLINIC_EMAIL = "leandentist@tiscali.it";

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Apri il menu" : "Chiudi il menu");
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Apri il menu");
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Booking form -> WhatsApp / email ---------- */
  var form = document.getElementById("bookingForm");
  var errorBox = document.getElementById("formError");
  var mailtoLink = document.getElementById("mailtoFallback");

  function readForm() {
    return {
      nome: document.getElementById("f-nome").value.trim(),
      telefono: document.getElementById("f-telefono").value.trim(),
      servizio: document.getElementById("f-servizio").value,
      sede: document.getElementById("f-sede").value,
      messaggio: document.getElementById("f-messaggio").value.trim()
    };
  }

  function composeMessage(d) {
    var lines = [
      "Buongiorno, sono " + d.nome + ".",
      "Vorrei prenotare: " + d.servizio + " (sede: " + d.sede + ").",
      "Il mio telefono: " + d.telefono + "."
    ];
    if (d.messaggio) lines.push("Messaggio: " + d.messaggio);
    lines.push("Grazie!");
    return lines.join("\n");
  }

  function validate(d) {
    var ok = d.nome.length >= 2 && d.telefono.replace(/\D/g, "").length >= 6;
    if (errorBox) errorBox.hidden = ok;
    return ok;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = readForm();
      if (!validate(d)) {
        var firstBad = d.nome.length < 2
          ? document.getElementById("f-nome")
          : document.getElementById("f-telefono");
        if (firstBad) firstBad.focus();
        return;
      }
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(composeMessage(d));
      window.open(url, "_blank", "noopener");
    });

    ["f-nome", "f-telefono"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", function () {
        if (errorBox && !errorBox.hidden) validate(readForm());
      });
    });
  }

  if (mailtoLink) {
    mailtoLink.addEventListener("click", function (e) {
      e.preventDefault();
      var d = readForm();
      if (!validate(d)) return;
      var subject = "Richiesta appuntamento — " + d.servizio + " (" + d.sede + ")";
      var href = "mailto:" + CLINIC_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(composeMessage(d));
      window.location.href = href;
    });
  }
})();

// Lightbox galleria
(function () {
  var imgs = document.querySelectorAll('.gallery-grid img');
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button aria-label="Chiudi">×</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  function close() { box.classList.remove('open'); }
  imgs.forEach(function (im) {
    im.addEventListener('click', function () { big.src = im.src; big.alt = im.alt; box.classList.add('open'); });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
