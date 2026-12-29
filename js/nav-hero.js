/* =====================================================================
   HOME PAGE — nav "current page" colour + hero slideshow
   Works next to the existing script.js without touching it:
   it only adds / removes the class "is-current" on menu links.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- 1. CURRENT-SECTION COLOUR (scroll) ---------- */
  // Any element with  data-spy="home"  /  data-spy="products game"  etc.
  // lights up the menu links that have the same  data-nav  value.
  var spyEls = Array.prototype.slice.call(document.querySelectorAll("[data-spy]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var moreToggle = document.querySelector(".more-toggle");
  var moreKeys = ["about", "values", "news", "reviews"]; // the items that live inside "More"

  function setCurrent(keys) {
    var showMore = false;
    navLinks.forEach(function (a) {
      var on = keys.indexOf(a.getAttribute("data-nav")) !== -1;
      a.classList.toggle("is-current", on);
      if (on && moreKeys.indexOf(a.getAttribute("data-nav")) !== -1) showMore = true;
    });
    if (moreToggle) moreToggle.classList.toggle("is-current", showMore);
  }

  function updateSpy() {
    // the "reading line": a little way down the screen, so a section lights
    // up when it is really in view (not only when it touches the very top)
    var probe = window.scrollY + Math.max(140, window.innerHeight * 0.3);
    var keys = [];
    var nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 80;

    if (nearBottom) {
      keys = ["contact"];
    } else {
      // the last section that has started above the reading line wins,
      // so small gaps between sections never fall back to "Home"
      spyEls.forEach(function (el) {
        var top = el.getBoundingClientRect().top + window.scrollY;
        if (probe >= top) {
          keys = el.getAttribute("data-spy").split(/\s+/);
        }
      });
    }
    if (!keys.length) keys = ["home"];
    setCurrent(keys);
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateSpy();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateSpy);
  window.addEventListener("load", updateSpy);
  updateSpy();

  // brief colour feedback the moment a link is tapped / clicked
  navLinks.forEach(function (a) {
    a.addEventListener("click", function () {
      setCurrent([a.getAttribute("data-nav")]);
    });
  });

  /* ---------- 2. "MORE" DROPDOWN (desktop) ---------- */
  var more = document.querySelector(".nav-more");
  if (more && moreToggle) {
    moreToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      more.classList.toggle("open");
    });
    document.addEventListener("click", function () {
      more.classList.remove("open");
    });
  }

  /* ---------- 3. HERO SLIDESHOW ---------- */
  // The slides themselves are written in  js/hero-slides.js  (window.HERO_SLIDES).
  // This part turns that list into slides on the page.

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    gadget: SVG_OPEN + '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
    design: SVG_OPEN + '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    event: SVG_OPEN + '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
  };

  var TYPES = {
    gadget: { tag: "GADGETS STORE", button: "Visit Store →", link: "store.html", art: "art-gadget", label: "Your gadget photo goes here", fit: "cover", text: "" },
    design: { tag: "GRAPHIC DESIGN", button: "Request a Design →", link: "", art: "art-graphics", label: "Your design goes here", fit: "contain",
              text: "Logos, flyers, brand kits and more, designed in-house." },
    event:  { tag: "WEDDINGS & EVENTS", button: "Visit Events Page →", link: "events.html", art: "art-events", label: "Your event flyer goes here", fit: "contain",
              text: "Weddings, ceremonies and events, planned from start to finish." }
  };

  function whatsappLink() {
    if (window.DESIGN_WHATSAPP_LINK) return window.DESIGN_WHATSAPP_LINK;
    var msg = "Hello IUEX Globe.Net, I would like to request a graphic design.";
    return "https://wa.me/" + (window.WHATSAPP_NUMBER || "") + "?text=" + encodeURIComponent(msg);
  }

  function makeLink(cls, href) {
    var a = el("a", cls);
    a.href = href;
    if (/^https?:/i.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  // A slide with  from: "YYYY-MM-DD"  and/or  until: "YYYY-MM-DD"  only shows between
  // those days (both included, using the visitor's own date) and vanishes by itself.
  function inWindow(s) {
    if (!s.from && !s.until) return true;
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    var today = d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    if (s.from && today < s.from) return false;
    if (s.until && today > s.until) return false;
    return true;
  }

  // The festive picture is drawn in code (brand blue + green + gold), so no image file is needed.
  var SEASON_ART =
    '<svg viewBox="0 0 460 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Christmas tree with stars and snow" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="sg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06305f"/><stop offset="0.6" stop-color="#0B4F9C"/><stop offset="1" stop-color="#12A8F5"/></linearGradient>' +
      '<linearGradient id="sg-tree" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fd877"/><stop offset="1" stop-color="#128a46"/></linearGradient>' +
      '<radialGradient id="sg-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="460" height="400" fill="url(#sg-sky)"/>' +
    '<circle cx="230" cy="92" r="70" fill="url(#sg-glow)"/>' +
    '<g fill="#fff" opacity=".85"><circle cx="48" cy="52" r="1.8"/><circle cx="110" cy="30" r="1.3"/><circle cx="392" cy="44" r="1.8"/><circle cx="338" cy="86" r="1.2"/><circle cx="72" cy="130" r="1.4"/><circle cx="420" cy="140" r="1.4"/><circle cx="160" cy="70" r="1.1"/></g>' +
    '<g fill="#F5C451"><path d="M60 96l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M400 90l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z"/></g>' +
    '<path d="M-10 332 Q120 296 230 322 T470 306 V410 H-10z" fill="#e8f2fd"/>' +
    '<path d="M-10 356 Q150 326 260 348 T470 340 V410 H-10z" fill="#fff"/>' +
    '<rect x="215" y="318" width="30" height="34" rx="3" fill="#7a4a24"/>' +
    '<path d="M230 148 L318 262 H142 Z" fill="url(#sg-tree)"/>' +
    '<path d="M230 190 L336 296 H124 Z" fill="url(#sg-tree)" opacity=".96"/>' +
    '<path d="M230 232 L354 328 H106 Z" fill="url(#sg-tree)" opacity=".92"/>' +
    '<path d="M230 148 L318 262 H230 Z M230 190 L336 296 H230 Z M230 232 L354 328 H230 Z" fill="#000" opacity=".08"/>' +
    '<path d="M168 260 Q230 276 292 260" stroke="#F5C451" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>' +
    '<path d="M150 296 Q230 316 310 296" stroke="#F5C451" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>' +
    '<g><circle cx="196" cy="240" r="7" fill="#F5C451"/><circle cx="266" cy="226" r="6" fill="#fff"/><circle cx="230" cy="276" r="7.5" fill="#12A8F5"/><circle cx="172" cy="306" r="7" fill="#fff"/><circle cx="288" cy="304" r="7" fill="#F5C451"/><circle cx="226" cy="178" r="5" fill="#12A8F5"/><circle cx="250" cy="206" r="5" fill="#F5C451"/></g>' +
    '<path d="M230 120l8.8 18.4 20 2.6-14.8 13.8 3.8 20-17.8-10-17.8 10 3.8-20-14.8-13.8 20-2.6z" fill="#F5C451"/>' +
    '<g class="season-snow" fill="#fff">' +
      '<circle cx="30" cy="40" r="3"/><circle cx="96" cy="110" r="2.4"/><circle cx="150" cy="30" r="2.8"/><circle cx="200" cy="78" r="2"/><circle cx="300" cy="50" r="2.8"/><circle cx="352" cy="120" r="2.4"/><circle cx="420" cy="70" r="3"/><circle cx="60" cy="200" r="2.4"/><circle cx="410" cy="210" r="2.6"/><circle cx="120" cy="250" r="2"/><circle cx="350" cy="260" r="2.2"/><circle cx="440" cy="290" r="2"/><circle cx="24" cy="300" r="2.2"/>' +
    '</g>' +
    '</svg>';

  function buildSeasonSlide(s) {
    var slide = el("article", "hero-slide season-slide");
    var media = el("div", "slide-media season-art");
    if (s.image) {
      // your own picture; if it cannot load, the drawn tree is shown instead
      media.className = "slide-media season-photo";
      // a soft blurred copy of the picture fills the empty sides
      var back = document.createElement("img");
      back.className = "season-bg";
      back.src = s.image;
      back.alt = "";
      back.setAttribute("aria-hidden", "true");
      media.appendChild(back);
      var pic = document.createElement("img");
      pic.src = s.image;
      pic.alt = s.alt || s.title || "";
      pic.addEventListener("error", function () {
        media.className = "slide-media season-art";
        media.removeAttribute("style");
        media.innerHTML = SEASON_ART;
      });
      media.appendChild(pic);
    } else {
      media.innerHTML = SEASON_ART;
    }
    slide.appendChild(media);

    var body = el("div", "slide-body");
    body.appendChild(el("span", "slide-tag season-tag", s.tag || "SEASON'S GREETINGS"));
    body.appendChild(el("h2", null, s.title || ""));
    if (s.text) body.appendChild(el("p", null, s.text));
    if (s.signName) {
      var sign = el("div", "season-sign");
      sign.appendChild(el("span", "season-sign-name", s.signName));
      if (s.signRole) sign.appendChild(el("span", "season-sign-role", s.signRole));
      body.appendChild(sign);
    }
    slide.appendChild(body);
    return slide;
  }

  function buildSlides(slider) {
    var box = slider.querySelector("#heroSlides");
    var data = (window.HERO_SLIDES || []).filter(inWindow);
    if (!box || !data.length) { slider.style.display = "none"; return; }

    data.forEach(function (s, i) {
      if (s.type === "season") { box.appendChild(buildSeasonSlide(s)); return; }
      var t = TYPES[s.type] || TYPES.gadget;
      var kind = TYPES[s.type] ? s.type : "gadget";
      var link = s.link || (kind === "design" ? whatsappLink() : t.link);
      var fit = s.fit || t.fit;

      var slide = el("article", "hero-slide");

      // picture (or a coloured placeholder while there is no picture yet)
      var media = makeLink("slide-media" + (fit === "contain" ? " fit-contain" : ""), link);
      function placeholder() {
        var d = el("div", "slide-art " + t.art);
        d.innerHTML = ICONS[kind];
        d.appendChild(el("span", null, s.placeholder || t.label));
        return d;
      }
      if (s.image) {
        var img = document.createElement("img");
        img.src = s.image;
        img.alt = s.alt || s.title || "";
        img.loading = i === 0 ? "eager" : "lazy";
        img.addEventListener("error", function () {
          if (img.parentNode) img.parentNode.replaceChild(placeholder(), img);
        });
        media.appendChild(img);
      } else {
        media.appendChild(placeholder());
      }
      slide.appendChild(media);

      // words under / beside the picture
      var body = el("div", "slide-body");
      body.appendChild(el("span", "slide-tag", s.tag || t.tag));
      body.appendChild(el("h2", null, s.title || ""));

      if (s.specs && s.specs.length) {
        var ul = el("ul", "spec-list");
        s.specs.forEach(function (line) {
          var li = el("li");
          var cut = String(line).indexOf(": ");
          if (cut > 0) {
            li.appendChild(el("small", null, line.slice(0, cut)));
            li.appendChild(document.createTextNode(line.slice(cut + 2)));
          } else {
            li.appendChild(document.createTextNode(line));
          }
          ul.appendChild(li);
        });
        body.appendChild(ul);
      } else {
        var words = (s.text != null) ? s.text : t.text;
        if (words) body.appendChild(el("p", null, words));
      }

      // button colour by slide kind (brand colours only): gadget = charcoal, design = green, others = blue
      var btnColour = (s.type === "gadget") ? " btn-dark" : (s.type === "design") ? " btn-green" : "";
      var btn = makeLink("primary-btn slide-btn" + btnColour, link);
      btn.textContent = s.button || t.button;
      // guests must sign up first (same gate as every other button)
      if (s.type === "design") btn.setAttribute("onclick", "return gateClick(event, this)");
      body.appendChild(btn);

      slide.appendChild(body);
      box.appendChild(slide);
    });
  }

  // Graphic Design buttons that carry  data-design-link  open the WhatsApp group
  // (set in js/hero-slides.js as window.DESIGN_WHATSAPP_LINK).
  if (window.DESIGN_WHATSAPP_LINK) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-design-link]"), function (a) {
      a.href = window.DESIGN_WHATSAPP_LINK;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  var slider = document.getElementById("heroSlider");
  if (!slider) return;
  buildSlides(slider);

  var slides = Array.prototype.slice.call(slider.querySelectorAll(".hero-slide"));
  var dotsBox = slider.querySelector(".hero-dots");
  var prevBtn = slider.querySelector(".hero-arrow.prev");
  var nextBtn = slider.querySelector(".hero-arrow.next");
  var index = 0;
  var timer = null;
  var DELAY = 7000;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var dots = slides.map(function (_, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show slide " + (i + 1));
    b.addEventListener("click", function () { show(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle("is-active", n === index); });
    dots.forEach(function (d, n) { d.classList.toggle("is-active", n === index); });
  }

  function restart() {
    stop();
    if (!reduceMotion) timer = setInterval(function () { show(index + 1); }, DELAY);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  if (prevBtn) prevBtn.addEventListener("click", function () { show(index - 1); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); restart(); });

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", restart);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", restart);

  // swipe on phones
  var startX = null;
  slider.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
    stop();
  }, { passive: true });
  slider.addEventListener("touchend", function (e) {
    if (startX !== null) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) show(dx < 0 ? index + 1 : index - 1);
    }
    startX = null;
    restart();
  }, { passive: true });

  show(0);
  restart();
})();