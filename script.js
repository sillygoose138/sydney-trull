(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motionEnabled = !prefersReduced;

  if (!motionEnabled) {
    document.body.classList.add("motion-off");
  }

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && motionEnabled) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Subtle parallax tilt on hero sigil
  const sigilWrap = document.getElementById("hero-sigil-wrap");
  const heroSigil = document.getElementById("hero-sigil");
  if (sigilWrap && heroSigil) {
    sigilWrap.addEventListener("mousemove", (event) => {
      if (!motionEnabled) return;
      const rect = sigilWrap.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroSigil.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    sigilWrap.addEventListener("mouseleave", () => {
      heroSigil.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // Filter interests
  const filterButtons = document.querySelectorAll(".filter-btn");
  const interestCards = document.querySelectorAll(".interest-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      interestCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = target === "all" || cat === target;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Mini interactive psylosigilism motif switcher
  const motifs = [
    {
      name: "Canopy",
      svg: `
        <circle cx="60" cy="60" r="46" stroke="#8ea48d" stroke-width="1" stroke-dasharray="2 5" opacity="0.7" />
        <path d="M36 62 C36 38, 84 38, 84 62 Z" stroke="#e8c547" stroke-width="1.4" fill="rgba(232,197,71,0.08)" />
        <line x1="60" y1="24" x2="60" y2="96" stroke="#e8c547" stroke-width="1.2" />
        <path d="M60 76 Q46 72 42 64 Q53 67 60 76 Z" stroke="#8ea48d" stroke-width="1.1" fill="rgba(142,164,141,0.18)" />
        <path d="M60 76 Q74 72 78 64 Q67 67 60 76 Z" stroke="#8ea48d" stroke-width="1.1" fill="rgba(142,164,141,0.18)" />
        <circle cx="60" cy="52" r="3" fill="#f5d86c" />
      `,
    },
    {
      name: "Mycelium",
      svg: `
        <polygon points="60,16 96,38 96,82 60,104 24,82 24,38" stroke="#8ea48d" stroke-width="1.1" opacity="0.7" fill="none" />
        <line x1="60" y1="16" x2="60" y2="104" stroke="#e8c547" stroke-width="1" opacity="0.6" />
        <line x1="24" y1="38" x2="96" y2="82" stroke="#e8c547" stroke-width="1" opacity="0.6" />
        <line x1="96" y1="38" x2="24" y2="82" stroke="#e8c547" stroke-width="1" opacity="0.6" />
        <circle cx="60" cy="60" r="10" stroke="#e8c547" stroke-width="1.3" fill="rgba(232,197,71,0.1)" />
        <circle cx="60" cy="60" r="2.8" fill="#f5d86c" />
        <circle cx="60" cy="16" r="2.5" fill="#e8c547" />
        <circle cx="60" cy="104" r="2.5" fill="#e8c547" />
      `,
    },
    {
      name: "Lantern",
      svg: `
        <circle cx="60" cy="60" r="42" stroke="#e8c547" stroke-width="1" opacity="0.55" />
        <path d="M40 48 A24 24 0 1 0 80 48 A19 19 0 1 1 40 48 Z" stroke="#e8c547" stroke-width="1.3" fill="rgba(232,197,71,0.08)" />
        <polygon points="60,26 76,60 60,94 44,60" stroke="#8ea48d" stroke-width="1.2" fill="none" />
        <circle cx="60" cy="60" r="4" fill="#f5d86c" />
        <line x1="16" y1="60" x2="32" y2="60" stroke="#e8c547" stroke-width="1" opacity="0.65" />
        <line x1="88" y1="60" x2="104" y2="60" stroke="#e8c547" stroke-width="1" opacity="0.65" />
      `,
    },
  ];

  const miniSigil = document.getElementById("mini-sigil");
  const cycleBtn = document.getElementById("sigil-cycle-btn");
  const motifName = document.getElementById("sigil-motif-name");
  let motifIndex = 0;

  function renderMotif() {
    if (!miniSigil || !motifName) return;
    miniSigil.innerHTML = motifs[motifIndex].svg;
    motifName.textContent = motifs[motifIndex].name;
  }

  renderMotif();
  if (cycleBtn) {
    cycleBtn.addEventListener("click", () => {
      motifIndex = (motifIndex + 1) % motifs.length;
      renderMotif();
    });
  }

  // Subtle floating firefly / golden spore canvas
  const canvas = document.getElementById("spore-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let spores = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initSpores() {
    const count = Math.min(28, Math.max(12, Math.floor(window.innerWidth / 52)));
    spores = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.14 + 0.04),
      alpha: Math.random() * 0.38 + 0.12,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.32,
    }));
  }

  function drawSpores(time) {
    if (!ctx || !canvas || !motionEnabled) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const s of spores) {
      s.x += s.vx + Math.sin(time * 0.0005 + s.phase) * 0.08;
      s.y += s.vy;

      if (s.y < -10) {
        s.y = canvas.height + 10;
        s.x = Math.random() * canvas.width;
      }
      if (s.x < -10) s.x = canvas.width + 10;
      if (s.x > canvas.width + 10) s.x = -10;

      const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0014 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.isGold
        ? `rgba(240, 207, 94, ${s.alpha * twinkle})`
        : `rgba(142, 164, 141, ${s.alpha * twinkle})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawSpores);
  }

  function startSpores() {
    if (!canvas || !ctx) return;
    resizeCanvas();
    initSpores();
    if (rafId) cancelAnimationFrame(rafId);
    if (motionEnabled) {
      rafId = requestAnimationFrame(drawSpores);
    }
  }

  window.addEventListener("resize", resizeCanvas);
  startSpores();

  // Motion preference toggle button
  const motionBtn = document.getElementById("motion-toggle");
  const motionState = document.getElementById("motion-state");
  function syncMotionUI() {
    if (!motionBtn || !motionState) return;
    motionState.textContent = motionEnabled ? "On" : "Off";
    motionBtn.setAttribute("aria-pressed", String(!motionEnabled));
  }
  syncMotionUI();

  if (motionBtn) {
    motionBtn.addEventListener("click", () => {
      motionEnabled = !motionEnabled;
      document.body.classList.toggle("motion-off", !motionEnabled);
      syncMotionUI();
      if (motionEnabled) {
        reveals.forEach((el) => el.classList.add("is-visible"));
        startSpores();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
  }
})();
