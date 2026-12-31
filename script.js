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

  // Subtle 3D tilt + soft golden sheen on the resume card
  const resumeCard = document.querySelector(".resume-card");
  if (resumeCard) {
    resumeCard.addEventListener("mousemove", (event) => {
      if (!motionEnabled) return;
      const rect = resumeCard.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 4.4;
      const ry = (px - 0.5) * 4.4;
      resumeCard.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      resumeCard.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      resumeCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    resumeCard.addEventListener("mouseleave", () => {
      resumeCard.style.transform = "rotateX(0deg) rotateY(0deg)";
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

  // Mini interactive woodland psylosigilism motif switcher
  const motifs = [
    {
      name: "Spore stem",
      svg: `
        <path d="M60 106 C58 84, 44 74, 52 54 C57 42, 62 34, 60 24" stroke="#dfc059" stroke-width="5.5" stroke-linecap="round" fill="none" />
        <ellipse cx="53" cy="68" rx="2.6" ry="5.5" transform="rotate(-18 53 68)" fill="#0e130f" />
        <ellipse cx="56" cy="54" rx="2" ry="3.8" transform="rotate(14 56 54)" fill="#ede7d9" opacity="0.88" />
        <path d="M38 38 C42 18, 78 18, 82 38 Q60 44 38 38 Z" stroke="#dfc059" stroke-width="1.8" fill="rgba(223,192,89,0.2)" />
        <line x1="48" y1="39" x2="58" y2="45" stroke="#ede7d9" stroke-width="0.9" opacity="0.65" />
        <line x1="72" y1="39" x2="62" y2="45" stroke="#ede7d9" stroke-width="0.9" opacity="0.65" />
        <path d="M54 84 C36 80, 28 66, 36 58 C41 53, 45 58, 41 63" stroke="#869674" stroke-width="1.7" stroke-linecap="round" fill="none" />
        <path d="M60 74 C78 72, 88 58, 84 48 C81 42, 75 47, 77 53" stroke="#869674" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <circle cx="30" cy="40" r="2.1" fill="#ede7d9" opacity="0.85" />
        <circle cx="92" cy="34" r="1.8" fill="#dfc059" opacity="0.85" />
        <circle cx="88" cy="78" r="2.3" fill="#b66d48" opacity="0.85" />
        <path d="M24 26 L25.4 29.6 L29 31 L25.4 32.4 L24 36 L22.6 32.4 L19 31 L22.6 29.6 Z" fill="#ede7d9" opacity="0.85" />
      `,
    },
    {
      name: "Fiddlehead",
      svg: `
        <path d="M36 102 C52 94, 48 76, 62 62 C78 46, 86 28, 70 20 C56 13, 44 26, 48 39 C51 49, 63 50, 67 42 C70 36, 65 30, 59 32" stroke="#dfc059" stroke-width="4.2" stroke-linecap="round" fill="none" />
        <circle cx="57" cy="67" r="2.2" fill="#0e130f" />
        <circle cx="67" cy="57" r="1.8" fill="#ede7d9" opacity="0.9" />
        <path d="M52 80 C34 78, 22 68, 20 56" stroke="#869674" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <path d="M40 76 C36 69, 31 68, 30 74 Z" fill="#869674" opacity="0.85" />
        <path d="M31 70 C27 63, 22 62, 22 68 Z" fill="#869674" opacity="0.8" />
        <path d="M64 78 C80 82, 92 76, 98 66" stroke="#dfc059" stroke-width="1.6" stroke-linecap="round" fill="none" />
        <circle cx="88" cy="48" r="2.2" fill="#ede7d9" opacity="0.8" />
        <circle cx="28" cy="40" r="2" fill="#b66d48" opacity="0.85" />
        <circle cx="42" cy="18" r="1.7" fill="#dfc059" opacity="0.8" />
        <path d="M90 22 L91.2 25.2 L94.4 26.4 L91.2 27.6 L90 30.8 L88.8 27.6 L85.6 26.4 L88.8 25.2 Z" fill="#ede7d9" opacity="0.85" />
      `,
    },
    {
      name: "Cluster",
      svg: `
        <path d="M58 104 C56 84, 38 72, 34 52" stroke="#dfc059" stroke-width="3.6" stroke-linecap="round" fill="none" />
        <path d="M58 104 C62 82, 62 60, 62 42" stroke="#dfc059" stroke-width="4.5" stroke-linecap="round" fill="none" />
        <path d="M58 104 C66 86, 82 76, 86 58" stroke="#869674" stroke-width="2.8" stroke-linecap="round" fill="none" />
        <ellipse cx="61" cy="70" rx="2.2" ry="4.5" fill="#0e130f" />
        <ellipse cx="60" cy="57" rx="1.8" ry="3.2" fill="#ede7d9" opacity="0.9" />
        <path d="M22 54 C24 38, 44 38, 46 54 Q34 58 22 54 Z" stroke="#b66d48" stroke-width="1.5" fill="rgba(182,109,72,0.22)" />
        <path d="M44 44 C48 22, 76 22, 80 44 Q62 50 44 44 Z" stroke="#dfc059" stroke-width="1.7" fill="rgba(223,192,89,0.24)" />
        <path d="M74 60 C77 48, 95 48, 98 60 Q86 64 74 60 Z" stroke="#869674" stroke-width="1.4" fill="rgba(134,150,116,0.22)" />
        <circle cx="52" cy="36" r="1.4" fill="#ede7d9" />
        <circle cx="68" cy="34" r="1.3" fill="#ede7d9" />
        <circle cx="28" cy="28" r="1.8" fill="#dfc059" opacity="0.85" />
        <circle cx="92" cy="38" r="2" fill="#ede7d9" opacity="0.8" />
        <path d="M90 18 L91.1 21 L94.1 22.1 L91.1 23.2 L90 26.2 L88.9 23.2 L85.9 22.1 L88.9 21 Z" fill="#dfc059" opacity="0.9" />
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

  // Interactive cat gallery cards
  const catGalleries = {
    sammy: [
      { src: "assets/cats/sammy-1.jpg", alt: "Sammy, orange fluffy cat relaxing with crossed paws" },
      { src: "assets/cats/sammy-2.jpg", alt: "Sammy glowing in rainbow window light" },
      { src: "assets/cats/sammy-3.jpg", alt: "Sammy sitting neatly with a fluffy tail wrap" },
      { src: "assets/cats/sammy-4.jpg", alt: "Sammy curled up asleep by the window" },
      { src: "assets/cats/sammy-5.jpg", alt: "Sammy close-up portrait" },
    ],
    beans: [
      { src: "assets/cats/beans-1.jpg", alt: "Beans, black cat wearing a pink collar with a bell" },
      { src: "assets/cats/beans-2.jpg", alt: "Beans squinting sleepily on a cozy blanket" },
    ],
    ponyo: [
      { src: "assets/cats/ponyo-1.jpg", alt: "Ponyo, black and white cat in golden sunlight" },
      { src: "assets/cats/ponyo-2.jpg", alt: "Ponyo napping in rainbow window light" },
      { src: "assets/cats/ponyo-3.jpg", alt: "Ponyo wearing a silly light-blue Croc hat" },
      { src: "assets/cats/ponyo-4.jpg", alt: "Ponyo side profile with rainbow light" },
      { src: "assets/cats/ponyo-5.jpg", alt: "Ponyo looking up from the floor" },
    ],
  };

  document.querySelectorAll(".cat-card").forEach((card) => {
    const key = card.getAttribute("data-cat");
    const photos = catGalleries[key];
    if (!photos || !photos.length) return;
    let idx = 0;
    const img = card.querySelector(".cat-photo");
    const counter = card.querySelector(".cat-counter");
    card.addEventListener("click", () => {
      idx = (idx + 1) % photos.length;
      if (img) {
        img.src = photos[idx].src;
        img.alt = photos[idx].alt;
      }
      if (counter) {
        counter.textContent = `${idx + 1} / ${photos.length}`;
      }
    });
  });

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

  // Scroll-scrubbed background video
  const bgVideo = document.getElementById("bg-video");
  if (bgVideo) {
    let targetTime = 0;
    let currentTime = 0;
    let videoReady = false;
    let scrubRaf = null;

    const getScrollProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const updateTarget = () => {
      if (!videoReady || !bgVideo.duration || !Number.isFinite(bgVideo.duration)) return;
      // Start past the initial black frame so tendrils are visible right at the top
      const startOffset = Math.min(bgVideo.duration * 0.12, 1.2);
      const safeDuration = Math.max(0, bgVideo.duration - startOffset - 0.04);
      targetTime = startOffset + getScrollProgress() * safeDuration;
      if (!scrubRaf && motionEnabled) {
        scrubRaf = requestAnimationFrame(tickScrub);
      }
    };

    const tickScrub = () => {
      scrubRaf = null;
      if (!motionEnabled || !videoReady) return;
      const diff = targetTime - currentTime;
      if (Math.abs(diff) > 0.004) {
        currentTime += diff * 0.16;
        if (!bgVideo.seeking) {
          try {
            bgVideo.currentTime = currentTime;
          } catch (_) {
            // Ignore seek errors while browser buffers
          }
        }
        scrubRaf = requestAnimationFrame(tickScrub);
      } else {
        currentTime = targetTime;
        if (!bgVideo.seeking && Math.abs(bgVideo.currentTime - currentTime) > 0.02) {
          try {
            bgVideo.currentTime = currentTime;
          } catch (_) {
            // Ignore seek errors while browser buffers
          }
        }
      }
    };

    const onReady = () => {
      videoReady = true;
      bgVideo.pause();
      const startOffset = Math.min((bgVideo.duration || 0) * 0.12, 1.2);
      const safeDuration = Math.max(0, (bgVideo.duration || 0) - startOffset - 0.04);
      targetTime = startOffset + getScrollProgress() * safeDuration;
      currentTime = targetTime;
      try {
        bgVideo.currentTime = currentTime;
      } catch (_) {
        // Ignore initial seek error if not yet decoded
      }
    };

    if (bgVideo.readyState >= 1) {
      onReady();
    } else {
      bgVideo.addEventListener("loadedmetadata", onReady, { once: true });
    }

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    bgVideo.addEventListener("seeked", () => {
      if (motionEnabled && Math.abs(targetTime - currentTime) > 0.004 && !scrubRaf) {
        scrubRaf = requestAnimationFrame(tickScrub);
      }
    });
  }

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
