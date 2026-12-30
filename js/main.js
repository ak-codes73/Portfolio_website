/* ==========================================================
   Aryan Kedar portfolio | main.js
   Edit the constants and POLICIES below. No HTML changes needed.
   ========================================================== */

/* ---------- Contact details (used everywhere on the site) ---------- */
const WHATSAPP_NUMBER = "917058868741";
const EMAIL = "ak.codes73@gmail.com";
const INSTAGRAM = "https://instagram.com/introvertguy_73";

/* ---------- Pre-filled WhatsApp messages, one per button context ---------- */
const WA_MESSAGES = {
  general: "Hi Aryan, I found your portfolio and I'd like to talk about a website for my business.",
  single: "Hi Aryan, I'd like a quote for a single-page website.",
  multi: "Hi Aryan, I'd like a quote for a multi-page website.",
  fullstack: "Hi Aryan, I'd like a quote for a full-stack website or online store.",
  extras: "Hi Aryan, I'd like to talk about extra features or support for my website.",
  policies: "Hi Aryan, I have a question about your policies."
};

/* ---------- Policies ---------- */
/* Edit these before going live.
   Add, remove or reword items freely. Each item needs a title and text.
   Text in [square brackets] is shown as "to be completed" on localhost only.
   If this array is empty, the whole Policies block is hidden. */
const POLICIES = [
  {
    title: "Payment terms",
    text: "50% to start the project, 50% on delivery. Final files and admin access are handed over after the final payment."
  },
  {
    title: "Revisions",
    text: "Includes 2 rounds of revisions. Extra rounds or major changes are quoted separately."
  },
  {
    title: "Timeline",
    text: "Single-page websites are delivered in 3-4 business days, and full-stack projects in 7-8 business days."
  },
  {
    title: "Hosting and domain",
    text: "Custom domain costs are not included and are to be borne by the client as per their preferred choice."
  },
  {
    title: "Cancellation and refunds",
    text: "Cancellations are permitted; however, the 50% advance payment is non-refundable."
  },
  {
    title: "Support after delivery",
    text: "Free support for 60 days after launching"
  }
];

/* ---------- Testimonials ---------- */
/* How to enable:
   1. Paste the client's real quote, name, role, and optional photo path (e.g. "assets/images/client.jpg") below.
   2. Change SHOW_TESTIMONIALS from false to true. */
const SHOW_TESTIMONIALS = false;
const TESTIMONIAL = {
  name: "",
  role: "Owner, Kedar Farmhouse",
  quote: "",
  photo: ""
};

/* ---------- New Year Offer (auto-expires after expiresAt) ---------- */
const NEW_YEAR_OFFER = {
  expiresAt: "2027-01-10T23:59:59+05:30",
  bannerText: "🎉 New Year Offer: Save up to ₹5,000 on your website. Book by 10 January 2027.",
  termsText: "Offer valid on bookings confirmed with a 40% advance by 10 January 2027. Prices are starting prices; extra features are quoted separately.",
  plans: {
    single: {
      name: "Single-Page Website",
      oldPrice: "₹4,999",
      newPrice: "₹3,999",
      saveText: "Save ₹1,000"
    },
    multi: {
      name: "Multi-Page Website",
      oldPrice: "₹9,999",
      newPrice: "₹7,999",
      saveText: "Save ₹2,000"
    },
    fullstack: {
      name: "Full-Stack Website / Online Store",
      oldPrice: "₹29,999",
      newPrice: "₹24,999",
      saveText: "Save ₹5,000"
    }
  }
};

/* ==========================================================
   Code below: no need to edit
   ========================================================== */

document.documentElement.classList.add("js");

/** Build a wa.me link with a pre-filled message. */
function waLink(key) {
  const msg = WA_MESSAGES[key] || WA_MESSAGES.general;
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
}

/** True when running locally (used to flag unfinished policy text). */
function isDevelopment() {
  return ["localhost", "127.0.0.1", "", "[::1]"].includes(location.hostname) || location.protocol === "file:";
}

/* ---------- Contact links ---------- */
function setupContactLinks() {
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink(el.dataset.wa));
  });

  const emailLink = document.getElementById("email-link");
  if (emailLink) {
    emailLink.href = "mailto:" + EMAIL;
    const emailText = emailLink.querySelector(".link-text");
    if (emailText) emailText.textContent = EMAIL;
    else emailLink.textContent = EMAIL;
  }
  const igLink = document.getElementById("instagram-link");
  if (igLink) {
    igLink.href = INSTAGRAM;
  }
}

/* ---------- Mobile menu ---------- */
function setupMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- Active nav link while scrolling ---------- */
function setupActiveNav() {
  const links = Array.from(document.querySelectorAll("a[data-nav]"));
  const sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) {
        const active = a.getAttribute("href") === "#" + entry.target.id;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(function (s) { observer.observe(s); });
}

/* ---------- Scroll reveal (with staggered children) ---------- */
function setupReveal() {
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.from(group.children).forEach(function (child, idx) {
      child.style.setProperty("--stagger-delay", (idx * 75) + "ms");
    });
  });

  const items = document.querySelectorAll(".reveal");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("visible");
      if (el.hasAttribute("data-stagger")) el.classList.add("stagger-done");
    });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("visible");
        if (el.hasAttribute("data-stagger")) {
          const totalWait = el.children.length * 75 + 620;
          window.setTimeout(function () {
            el.classList.add("stagger-done");
          }, totalWait);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- Hero word split & preloader ---------- */
function setupHeroAndPreloader() {
  const preloader = document.getElementById("preloader");
  const title = document.querySelector("[data-split-words]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (title) {
    const raw = title.textContent.trim();
    title.setAttribute("aria-label", raw);
    title.textContent = "";
    raw.split(/\s+/).forEach(function (word, i, arr) {
      const span = document.createElement("span");
      span.className = "word";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--word-delay", (i * 55) + "ms");
      span.textContent = word;
      title.appendChild(span);
      if (i < arr.length - 1) title.appendChild(document.createTextNode(" "));
    });
  }

  function finishIntro() {
    if (preloader) preloader.classList.add("done");
    if (title) {
      window.requestAnimationFrame(function () {
        title.classList.add("words-ready");
      });
    }
  }

  if (reduce || !preloader) {
    finishIntro();
    return;
  }

  window.setTimeout(finishIntro, 320);
}

/* ---------- Scroll progress, navbar shrink & hero parallax ---------- */
function setupScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    if (canHover && !reduce && y < window.innerHeight * 1.2) {
      parallaxEls.forEach(function (el) {
        const speed = parseFloat(el.dataset.parallax) || 0;
        el.style.transform = "translate3d(0, " + (y * speed).toFixed(1) + "px, 0)";
      });
    }
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ---------- Desktop-only cursor glow, magnetic buttons & 3D card tilt ---------- */
function setupPointerEffects() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduce) return;

  const glow = document.getElementById("cursor-glow");
  if (glow) {
    let gx = -999, gy = -999, raf = 0;
    document.addEventListener("pointermove", function (e) {
      gx = e.clientX - 210;
      gy = e.clientY - 210;
      glow.classList.add("active");
      if (!raf) {
        raf = window.requestAnimationFrame(function () {
          raf = 0;
          glow.style.transform = "translate3d(" + gx + "px, " + gy + "px, 0)";
        });
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      glow.classList.remove("active");
    });
  }

  document.querySelectorAll(".btn-magnetic").forEach(function (btn) {
    btn.addEventListener("mousemove", function (e) {
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 12;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
      btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + (dy - 2).toFixed(1) + "px, 0)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "";
    });
  });

  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      const parent = card.parentElement;
      if (parent && parent.hasAttribute("data-stagger")) {
        parent.classList.add("stagger-done");
      }
    });
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-y * 6).toFixed(2);
      const ry = (x * 6).toFixed(2);
      card.style.transition = "transform 0.08s ease-out, box-shadow 0.3s ease, border-color 0.3s ease";
      card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transition = "";
      card.style.transform = "";
    });
  });
}

/* ---------- Count-up animation for any [data-count] stats ---------- */
function setupCountUp() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      if (isNaN(target)) return;
      observer.unobserve(el);
      const start = performance.now();
      const dur = 800;
      function step(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (t < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  els.forEach(function (el) { observer.observe(el); });
}

/* ---------- Testimonials (hidden while SHOW_TESTIMONIALS is false) ---------- */
function renderTestimonial() {
  const section = document.getElementById("testimonials");
  const navLink = document.querySelector("[data-nav-testimonials]");
  if (!section) return;

  const hasQuote = TESTIMONIAL && typeof TESTIMONIAL.quote === "string" && TESTIMONIAL.quote.trim().length > 0;
  if (!SHOW_TESTIMONIALS || !hasQuote) {
    section.hidden = true;
    if (navLink) navLink.hidden = true;
    return;
  }

  const quoteEl = document.getElementById("testimonial-quote");
  const nameEl = document.getElementById("testimonial-name");
  const roleEl = document.getElementById("testimonial-role");
  const photoEl = document.getElementById("testimonial-photo");

  if (quoteEl) quoteEl.textContent = TESTIMONIAL.quote;
  if (nameEl) nameEl.textContent = TESTIMONIAL.name || "";
  if (roleEl) roleEl.textContent = TESTIMONIAL.role || "";
  if (photoEl) {
    if (TESTIMONIAL.photo) {
      photoEl.src = TESTIMONIAL.photo;
      photoEl.alt = TESTIMONIAL.name ? TESTIMONIAL.name : "Client photo";
      photoEl.hidden = false;
    } else {
      photoEl.hidden = true;
    }
  }

  section.hidden = false;
  if (navLink) navLink.hidden = false;
}

/* ---------- Project screenshots: show placeholder if image is missing ---------- */
function setupImageFallbacks() {
  document.querySelectorAll(".shot img").forEach(function (img) {
    function fail() { img.closest(".shot").classList.add("no-image"); }
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });
}

/* ---------- Policies accordion ---------- */
function renderPolicies() {
  const block = document.getElementById("policies");
  const list = document.getElementById("policies-list");
  if (!block || !list) return;

  if (!Array.isArray(POLICIES) || POLICIES.length === 0) {
    block.hidden = true;
    return;
  }

  const dev = isDevelopment();
  list.innerHTML = "";

  POLICIES.forEach(function (policy, i) {
    const item = document.createElement("div");
    item.className = "acc-item";

    const heading = document.createElement("h4");
    heading.style.margin = "0";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "acc-btn";
    btn.id = "policy-btn-" + i;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "policy-panel-" + i);

    const label = document.createElement("span");
    label.textContent = policy.title;

    // Flag unfinished [bracketed] text, development only
    if (dev && /\[[^\]]*\]/.test(policy.title + " " + policy.text)) {
      item.classList.add("is-todo");
      const flag = document.createElement("span");
      flag.className = "todo-flag";
      flag.textContent = "to be completed";
      label.appendChild(flag);
    }

    const icon = document.createElement("span");
    icon.className = "acc-icon";
    icon.setAttribute("aria-hidden", "true");

    btn.appendChild(label);
    btn.appendChild(icon);
    heading.appendChild(btn);

    const panel = document.createElement("div");
    panel.className = "acc-panel";
    panel.id = "policy-panel-" + i;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", btn.id);
    panel.hidden = true;
    panel.textContent = policy.text;

    btn.addEventListener("click", function () {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });

    item.appendChild(heading);
    item.appendChild(panel);
    list.appendChild(item);
  });

  block.hidden = false;
}

/* ---------- Work carousel ---------- */
function setupCarousel() {
  const track = document.getElementById("work-track");
  const prev = document.getElementById("work-prev");
  const next = document.getElementById("work-next");
  const dotsWrap = document.getElementById("work-dots");
  if (!track || !prev || !next || !dotsWrap) return;

  const cards = Array.from(track.children);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;

  // One dot per project
  const dots = cards.map(function (card, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Go to project " + (i + 1));
    dot.addEventListener("click", function () { goTo(i); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function goTo(i) {
    const index = Math.max(0, Math.min(cards.length - 1, i));
    track.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }

  function update() {
    // Current = the card whose left edge is closest to the scroll position
    const start = cards[0].offsetLeft;
    let best = 0, bestDist = Infinity;
    cards.forEach(function (card, i) {
      const d = Math.abs(card.offsetLeft - start - track.scrollLeft);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    current = best;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (atEnd) current = cards.length - 1;
    dots.forEach(function (dot, i) { dot.setAttribute("aria-selected", String(i === current)); });
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = atEnd;
  }

  prev.addEventListener("click", function () { goTo(current - 1); });
  next.addEventListener("click", function () { goTo(current + 1); });
  track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
  });
  window.addEventListener("resize", update);
  update();
}

/* ---------- New Year Offer ---------- */
function isOfferActive() {
  const end = Date.parse(NEW_YEAR_OFFER.expiresAt);
  return !isNaN(end) && Date.now() <= end;
}

function setupNewYearOffer() {
  const active = isOfferActive();
  const banner = document.getElementById("offer-banner");
  const bannerText = document.getElementById("offer-banner-text");
  const terms = document.getElementById("offer-terms");

  if (banner) {
    if (bannerText) bannerText.textContent = NEW_YEAR_OFFER.bannerText;
    banner.hidden = !active;
  }
  if (terms) {
    terms.textContent = NEW_YEAR_OFFER.termsText;
    terms.hidden = !active;
  }

  Object.keys(NEW_YEAR_OFFER.plans).forEach(function (key) {
    const plan = NEW_YEAR_OFFER.plans[key];
    const card = document.querySelector('[data-plan="' + key + '"]');
    if (card) {
      const meta = card.querySelector(".price-meta");
      const oldEl = card.querySelector(".price-old");
      const saveEl = card.querySelector(".save-badge");
      const priceEl = card.querySelector(".price");

      if (meta) meta.hidden = !active;
      if (oldEl) oldEl.textContent = plan.oldPrice;
      if (saveEl) saveEl.textContent = plan.saveText;
      if (priceEl) priceEl.textContent = "Starting from " + (active ? plan.newPrice : plan.oldPrice);
    }

    if (active) {
      WA_MESSAGES[key] = "Hi Aryan, I'd like to book the " + plan.name + " under the New Year Offer (" + plan.newPrice + ").";
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", function () {
  setupNewYearOffer();
  setupContactLinks();
  setupMenu();
  renderTestimonial();
  setupActiveNav();
  setupImageFallbacks();
  renderPolicies();
  setupCarousel();
  setupHeroAndPreloader();
  setupScrollEffects();
  setupPointerEffects();
  setupCountUp();
  setupReveal();
});
