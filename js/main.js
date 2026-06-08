/* =========================================================================
   AI Glasses for Business — interactive modules
   Progressive enhancement: data injected here; all links/text are real.
   ========================================================================= */
(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* glasses icon reused in product tiles */
  const GLASSES_SVG = `<svg viewBox="0 0 200 80" fill="none" stroke="currentColor" stroke-width="3"><rect x="12" y="22" width="74" height="42" rx="8"/><rect x="114" y="22" width="74" height="42" rx="8"/><path d="M86 36 q14 -8 28 0"/><path d="M12 30 l-9 -6 M188 30 l9 -6"/></svg>`;

  /* ------------------------------------------------------------- DATA */
  const PRODUCTS = [
    { id: "rokid-glasses", brand: "Rokid", name: "Rokid Glasses", type: "display", spec: "Binocular AR · 49 g · live translation", price: "€649", badge: "Best seller" },
    { id: "realwear-nav",  brand: "RealWear", name: "Navigator 520", type: "assisted", spec: "Monocular · 48 MP · IP66 rugged", price: "€1,799", badge: "Rugged" },
    { id: "xreal-air2",    brand: "XReal", name: "Air 2 Ultra", type: "ar", spec: "Binocular 1080p · 6DoF · 80 g", price: "€699", badge: null },
    { id: "vuzix-m400",    brand: "Vuzix", name: "M400", type: "assisted", spec: "Monocular · Android · hands-free", price: "€1,999", badge: null },
    { id: "rokid-max",     brand: "Rokid", name: "Max Pro", type: "ar", spec: "Binocular 120\" · spatial · 75 g", price: "€529", badge: null },
    { id: "xreal-one",     brand: "XReal", name: "One", type: "display", spec: "Virtual desktop · 0° tilt · 84 g", price: "€599", badge: "New" },
    { id: "vuzix-z100",    brand: "Vuzix", name: "Z100", type: "audio", spec: "Lightweight · monochrome HUD · 38 g", price: "€499", badge: null },
    { id: "realwear-hmt",  brand: "RealWear", name: "HMT-1Z1", type: "assisted", spec: "Intrinsically safe · ATEX zone 1", price: "€2,499", badge: "Hazardous areas" },
  ];

  const BRANDS = [
    { name: "Rokid", desc: "Lightweight binocular glasses with on-device translation and AI assistant." },
    { name: "XReal", desc: "High-resolution displays for virtual desktop and spatial workflows." },
    { name: "RealWear", desc: "Rugged, voice-first assisted-reality headsets for the toughest field." },
    { name: "Vuzix", desc: "Enterprise monocular smart glasses with deep MDM and SDK support." },
  ];

  const USECASES = [
    { id: "remote-support", icon: "🛠️", title: "Remote support", problem: "Costly truck rolls & expert travel",
      body: "An off-site expert sees the live point-of-view feed and annotates it in real time, guiding the on-site technician hands-free.",
      stat: ["−43%", "issue-resolution time"], rec: "RealWear Navigator 520", recId: "realwear-nav" },
    { id: "live-translation", icon: "🌍", title: "Live translation", problem: "Language barriers in the field",
      body: "Real-time captions and translation appear in the line of sight, so cross-border teams and customers understand each other instantly.",
      stat: ["40+", "languages supported"], rec: "Rokid Glasses", recId: "rokid-glasses" },
    { id: "ai-assistant", icon: "🤖", title: "AI assistant", problem: "Hands full, info out of reach",
      body: "A voice AI answers questions, pulls up manuals and logs actions without the worker touching a screen.",
      stat: ["100%", "hands-free operation"], rec: "Vuzix M400", recId: "vuzix-m400" },
    { id: "virtual-desktop", icon: "🖥️", title: "Virtual desktop", problem: "No monitors on the move",
      body: "A large private screen travels with the worker — multiple windows anywhere, no hardware to set up.",
      stat: ["120\"", "virtual display"], rec: "XReal Air 2 Ultra", recId: "xreal-air2" },
    { id: "training", icon: "🎓", title: "Training", problem: "Slow, instructor-bound onboarding",
      body: "Step-by-step guided procedures overlay the real task, so new staff learn by doing with fewer errors.",
      stat: ["×3", "training throughput"], rec: "Rokid Glasses", recId: "rokid-glasses" },
    { id: "logistics", icon: "📦", title: "Logistics / pick-by-vision", problem: "Scanner juggling slows picking",
      body: "Pick lists and barcodes are read and confirmed in view, keeping both hands on the goods.",
      stat: ["+22%", "pick rate"], rec: "Vuzix M400", recId: "vuzix-m400" },
  ];

  const FAQ = [
    ["What's the difference between AI glasses and smart glasses?", "In business contexts the terms overlap — \"smart glasses\" is the common buyer term, while \"AI glasses\" highlights the on-board camera, display and voice AI. We use AI Glasses as the category name and treat smart glasses as a synonym."],
    ["Do AI glasses work without a phone?", "Many enterprise models (e.g. RealWear, Vuzix M400) are standalone Android devices. Lightweight display glasses such as XReal tether to a phone or compute puck. We match the device to your IT setup."],
    ["Can we manage them with our MDM?", "Yes. The enterprise lines support common MDM/EMM platforms. Our configuration service can enrol and pre-provision every unit before it ships."],
    ["What about volume pricing and framework agreements?", "We offer tiered volume pricing and can set up framework agreements. Request a quote with your expected quantities and rollout timeline."],
    ["Which regions do you ship to?", "Eight storefronts across the EU and US, with local invoicing and duties handled. Lead times depend on quantity and configuration."],
    ["Can you run a pilot before we commit?", "Yes — we routinely arrange evaluation units and on-site demos so your team can validate the workflow before scaling."],
    ["Are there models for hazardous environments?", "Yes. Intrinsically-safe options such as the RealWear HMT-1Z1 are certified for ATEX zone 1 / hazardous areas."],
    ["What support do enterprise customers get?", "A dedicated B2B contact, configuration services, warranty handling and firmware support for the life of the deployment."],
  ];

  /* ------------------------------------------------------- tile factory */
  function tile(p) {
    const badge = p.badge ? `<span class="tile__badge">${p.badge}</span>` : "";
    return `<article class="tile" data-type="${p.type}">
      <div class="tile__media">${badge}${GLASSES_SVG}</div>
      <div class="tile__body">
        <span class="tile__brand">${p.brand}</span>
        <h3 class="tile__name">${p.name}</h3>
        <p class="tile__spec">${p.spec}</p>
        <div class="tile__foot">
          <span class="tile__price">${p.price} <small>excl. VAT</small></span>
          <button class="btn btn-primary btn-sm add-cart" data-name="${p.name}">Add</button>
        </div>
      </div>
    </article>`;
  }

  /* ------------------------------------------------------- 5. type tiles + filter */
  const typeTiles = $("#typeTiles");
  if (typeTiles) {
    typeTiles.innerHTML = PRODUCTS.map(tile).join("");
    $$(".pilltab[data-filter]").forEach(tab => {
      tab.addEventListener("click", () => {
        $$(".pilltab[data-filter]").forEach(t => t.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        const f = tab.dataset.filter;
        $$(".tile", typeTiles).forEach(t => {
          t.classList.toggle("hidden", !(f === "all" || t.dataset.type === f));
        });
      });
    });
  }

  /* ------------------------------------------------------- 11. recommended tiles */
  const recTiles = $("#recTiles");
  if (recTiles) {
    recTiles.innerHTML = ["rokid-glasses", "xreal-air2", "realwear-nav", "vuzix-m400"]
      .map(id => tile(PRODUCTS.find(p => p.id === id))).join("");
  }

  /* ------------------------------------------------------- 6. brands */
  const brandGrid = $("#brandGrid");
  if (brandGrid) {
    brandGrid.innerHTML = BRANDS.map(b => `<div class="brand-card">
      <div class="brand-card__logo">${b.name}</div>
      <p class="brand-card__desc">${b.desc}</p>
      <a href="#types" class="btn-text">View range</a>
    </div>`).join("");
  }

  /* ------------------------------------------------------- 7. use-case explorer */
  const ucRail = $("#ucRail"), ucPanel = $("#ucPanel");
  if (ucRail && ucPanel) {
    ucRail.innerHTML = USECASES.map((u, i) => `<button class="uc__tab" role="tab"
      aria-selected="${i === 0}" data-uc="${u.id}">
      <span class="uc__tab-ico">${u.icon}</span><span class="uc__tab-title">${u.title}</span>
    </button>`).join("");

    function renderUC(u) {
      const rec = PRODUCTS.find(p => p.id === u.recId);
      ucPanel.innerHTML = `<div class="uc__panel-grid uc-panel-anim">
        <div>
          <div class="uc__problem">Problem · ${u.problem}</div>
          <h3>${u.title}</h3>
          <p>${u.body}</p>
          <div class="uc__stat"><b>${u.stat[0]}</b><span>${u.stat[1]}</span></div>
          <div><a href="#usecases" class="btn-text">Explore the ${u.title.toLowerCase()} use case →</a></div>
        </div>
        <div class="uc__rec">
          <small>Recommended device</small>
          <div class="name">${u.rec}</div>
          <p class="tile__spec">${rec ? rec.spec : ""}</p>
          <button class="btn btn-primary btn-sm btn-block add-cart" data-name="${u.rec}">Add to quote</button>
        </div>
      </div>`;
    }
    renderUC(USECASES[0]);
    ucRail.addEventListener("click", e => {
      const tab = e.target.closest(".uc__tab"); if (!tab) return;
      $$(".uc__tab", ucRail).forEach(t => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderUC(USECASES.find(u => u.id === tab.dataset.uc));
      if (location.hash !== "#" + tab.dataset.uc) history.replaceState(null, "", "#" + tab.dataset.uc);
    });
    // deep link support
    const deep = USECASES.find(u => u.id === location.hash.slice(1));
    if (deep) { const t = $(`[data-uc="${deep.id}"]`); if (t) t.click(); }
  }

  /* ------------------------------------------------------- 14. FAQ accordion */
  const faq = $("#faq");
  if (faq) {
    faq.innerHTML = FAQ.map(([q, a], i) => `<div class="faq__item">
      <button class="faq__q" aria-expanded="false" aria-controls="faqa${i}">${q}</button>
      <div class="faq__a" id="faqa${i}"><div class="faq__a-inner">${a}</div></div>
    </div>`).join("");
    faq.addEventListener("click", e => {
      const q = e.target.closest(".faq__q"); if (!q) return;
      const open = q.getAttribute("aria-expanded") === "true";
      q.setAttribute("aria-expanded", String(!open));
      const a = q.nextElementSibling;
      a.style.maxHeight = open ? null : a.scrollHeight + "px";
    });
    // FAQPage JSON-LD
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
    });
    document.head.appendChild(ld);
  }

  /* ------------------------------------------------------- 4. read more */
  const rmToggle = $("#rmToggle"), rmBody = $("#rmBody");
  if (rmToggle) {
    rmToggle.addEventListener("click", () => {
      const open = rmBody.classList.toggle("open");
      rmToggle.setAttribute("aria-expanded", String(open));
      rmToggle.textContent = open ? "Read less" : "Read more";
    });
  }

  /* ------------------------------------------------------- 3. hotspots */
  const hotspotWrap = $("#hotspotWrap");
  if (hotspotWrap) {
    const closeAll = () => {
      $$(".hotspot-card", hotspotWrap).forEach(c => c.classList.remove("open"));
      $$(".hotspot", hotspotWrap).forEach(h => h.setAttribute("aria-expanded", "false"));
    };
    $$(".hotspot", hotspotWrap).forEach(h => {
      h.addEventListener("click", e => {
        e.stopPropagation();
        const card = $(`[data-card="${h.dataset.hotspot}"]`, hotspotWrap);
        const isOpen = card.classList.contains("open");
        closeAll();
        if (!isOpen) { card.classList.add("open"); h.setAttribute("aria-expanded", "true"); }
      });
    });
    document.addEventListener("click", e => { if (!e.target.closest(".hotspot-wrap")) closeAll(); });
  }

  /* ------------------------------------------------------- 8. count-up */
  function countUp(el) {
    const to = parseFloat(el.dataset.to);
    if (reduceMotion) { el.textContent = to; return; }
    const dur = 1400, start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------- 9. with/without chart */
  const wwData = {
    resolution: { with: "40,205 155,150 270,110 385,75 500,50",  without: "40,200 155,195 270,185 385,180 500,175", delta: "−43% time" },
    fix:        { with: "40,210 155,160 270,120 385,90 500,60",  without: "40,205 155,200 270,190 385,185 500,178", delta: "+30% first-time-fix" },
    training:   { with: "40,215 155,140 270,95 385,70 500,48",   without: "40,205 155,202 270,196 385,192 500,188", delta: "×3 throughput" },
  };
  const lineWith = $("#lineWith"), lineWithout = $("#lineWithout"), wwCallout = $("#wwCallout");
  function drawWW() { if (lineWith) { lineWith.classList.add("draw"); lineWithout.classList.add("draw"); } }
  if (lineWith) {
    $$(".pilltab[data-metric]").forEach(b => {
      b.addEventListener("click", () => {
        $$(".pilltab[data-metric]").forEach(x => x.setAttribute("aria-selected", "false"));
        b.setAttribute("aria-selected", "true");
        const d = wwData[b.dataset.metric];
        lineWith.classList.remove("draw"); lineWithout.classList.remove("draw");
        lineWith.setAttribute("points", d.with);
        lineWithout.setAttribute("points", d.without);
        wwCallout.textContent = "▲ " + d.delta;
        requestAnimationFrame(() => requestAnimationFrame(drawWW));
      });
    });
  }

  /* ------------------------------------------------------- 10. selector wizard */
  const STEPS = [
    { q: "What's the primary use case?", sub: "Pick the job that matters most.", opts: [
      { ico: "🛠️", title: "Remote support", desc: "See-what-I-see assist", tag: "assisted" },
      { ico: "🌍", title: "Translation & comms", desc: "Live captions", tag: "display" },
      { ico: "🖥️", title: "Virtual desktop", desc: "Screens on the move", tag: "ar" },
      { ico: "📦", title: "Logistics / picking", desc: "Hands-free workflow", tag: "assisted" },
    ]},
    { q: "What environment?", sub: "Where will they be worn?", opts: [
      { ico: "🏭", title: "Industrial / field", desc: "Rugged, hands-free", tag: "assisted" },
      { ico: "🏢", title: "Office / hybrid", desc: "Lightweight, all-day", tag: "display" },
      { ico: "⚠️", title: "Hazardous areas", desc: "Certified safe", tag: "assisted" },
      { ico: "🚚", title: "Warehouse", desc: "Movement-heavy", tag: "assisted" },
    ]},
    { q: "Do you need a rich display?", sub: "How much should it show?", opts: [
      { ico: "📐", title: "Full AR overlay", desc: "3D, binocular", tag: "ar" },
      { ico: "🔆", title: "Simple HUD", desc: "Monocular info", tag: "assisted" },
      { ico: "🖥️", title: "Big virtual screen", desc: "Desktop replacement", tag: "ar" },
      { ico: "🔇", title: "Audio-first", desc: "Minimal display", tag: "audio" },
    ]},
  ];
  const wizard = $("#wizard");
  if (wizard) {
    let step = 0; const answers = [];
    function progress() {
      return `<div class="wizard__progress">${STEPS.map((_, i) =>
        `<span class="${i < step ? "done" : i === step ? "current" : ""}"></span>`).join("")}
        <span class="${step >= STEPS.length ? "done" : ""}"></span></div>`;
    }
    function renderStep() {
      if (step >= STEPS.length) return renderResult();
      const s = STEPS[step];
      wizard.innerHTML = progress() + `<div class="wizard__step">
        <h3>${s.q}</h3><p class="sub">${s.sub}</p>
        <div class="wizard__opts">${s.opts.map((o, i) =>
          `<button class="wizard__opt" data-i="${i}"><span class="o-ico">${o.ico}</span>
            <span><span class="o-title">${o.title}</span><br><span class="o-desc">${o.desc}</span></span></button>`).join("")}</div>
        <div class="wizard__nav">
          <button class="btn-text" data-act="back" ${step === 0 ? "style=visibility:hidden" : ""}>← Back</button>
          <span class="o-desc">Step ${step + 1} of ${STEPS.length}</span>
        </div></div>`;
    }
    function renderResult() {
      const tags = answers.map(a => a.tag);
      const score = p => tags.filter(t => t === p.type).length;
      const picks = [...PRODUCTS].sort((a, b) => score(b) - score(a)).slice(0, 3);
      wizard.innerHTML = progress() + `<div class="wizard__step wizard__result">
        <h3>Your shortlist</h3><p class="sub">Based on your answers, these fit best.</p>
        <div class="tiles">${picks.map(tile).join("")}</div>
        <div class="wizard__nav" style="justify-content:center;gap:14px">
          <button class="btn btn-teal-outline" data-act="restart">Start over</button>
          <a href="#final" class="btn btn-primary">Talk to an expert</a>
        </div></div>`;
    }
    wizard.addEventListener("click", e => {
      const opt = e.target.closest(".wizard__opt");
      const act = e.target.closest("[data-act]");
      if (opt) { answers[step] = STEPS[step].opts[+opt.dataset.i]; step++; renderStep(); }
      else if (act) {
        const a = act.dataset.act;
        if (a === "back") { step = Math.max(0, step - 1); renderStep(); }
        if (a === "restart") { step = 0; answers.length = 0; renderStep(); }
      }
    });
    renderStep();
  }

  /* ------------------------------------------------------- cart + toast */
  let cart = 0;
  const cartCount = $("#cartCount"), toast = $("#toast"), toastMsg = $("#toastMsg");
  let toastTimer;
  function showToast(msg) {
    toastMsg.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest(".add-cart"); if (!btn) return;
    cart++; cartCount.textContent = cart;
    showToast(`Added ${btn.dataset.name} to cart`);
  });
  const cartBtn = $("#cartBtn");
  if (cartBtn) cartBtn.addEventListener("click", () =>
    showToast(cart ? `${cart} item${cart > 1 ? "s" : ""} in cart — checkout in full build` : "Your cart is empty"));

  /* ------------------------------------------------------- hero video scroll-scrub */
  const heroVideo = $("#heroVideo"), heroWrap = $("#heroVideoWrap"), scrubHint = $("#scrubHint");
  if (heroVideo && heroWrap) {
    let duration = 0, targetT = 0, currentT = 0, rafOn = false;

    function scrubProgress() {
      // whole clip plays across the first ~1.2 viewports of scroll
      const dist = window.innerHeight * 1.2;
      return Math.min(Math.max(window.scrollY / dist, 0), 1);
    }
    function seekLoop() {
      currentT += (targetT - currentT) * 0.14;            // lerp = fluid scrub
      if (Math.abs(targetT - currentT) < 0.008) currentT = targetT;
      if (heroVideo.readyState >= 2) { try { heroVideo.currentTime = currentT; } catch (e) {} }
      if (Math.abs(targetT - currentT) > 0.004) requestAnimationFrame(seekLoop);
      else rafOn = false;
    }
    function onScrubScroll() {
      if (!duration) return;
      targetT = scrubProgress() * duration;
      if (scrubHint) scrubHint.style.opacity = window.scrollY > 40 ? "0" : "1";
      if (!rafOn) { rafOn = true; requestAnimationFrame(seekLoop); }
    }

    heroVideo.addEventListener("loadedmetadata", () => {
      duration = heroVideo.duration || 0;
      try { heroVideo.currentTime = 0.001; } catch (e) {}    // paint first frame
      if (reduceMotion) return;                              // static for reduced-motion
      onScrubScroll();
      window.addEventListener("scroll", onScrubScroll, { passive: true });
      window.addEventListener("resize", onScrubScroll, { passive: true });
    });
    heroVideo.load();
  }

  /* ------------------------------------------------------- scroll progress bar */
  const progressBar = $("#scrollProgress");
  if (progressBar) {
    const onProg = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progressBar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onProg, { passive: true });
    window.addEventListener("resize", onProg, { passive: true });
    onProg();
  }

  /* ------------------------------------------------------- scroll reveal + triggers */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        if (en.target.id === "stats") $$(".count", en.target).forEach(countUp);
        if (en.target.id === "compare") drawWW();
        io.unobserve(en.target);
      });
    }, { threshold: 0.18 });
    $$(".reveal").forEach(el => io.observe(el));
    ["stats", "compare"].forEach(id => { const s = $("#" + id); if (s) io.observe(s); });
  } else {
    $$(".reveal").forEach(el => el.classList.add("in"));
    $$(".count").forEach(countUp); drawWW();
  }
})();
