(function () {
  "use strict";

  const computedFont = window.getComputedStyle(document.body).fontFamily;
  console.info("[Concept B] Computed body font-family:", computedFont);

  // Mobile Menu
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Procedural Mathematical X-Lattice Canvas
  const canvas = document.getElementById("x-lattice-canvas");
  const readout = document.getElementById("field-readout");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let t = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const modes = {
      software: { spacing: 74, twist: 0.7, speed: 0.008, color: "#1A7DD7", label: "FIELD // SOFTWARE SYMMETRY" },
      enterprise: { spacing: 86, twist: 0.35, speed: 0.005, color: "#38BDF8", label: "FIELD // ENTERPRISE GRID" },
      ai: { spacing: 62, twist: 1.35, speed: 0.013, color: "#38BDF8", label: "FIELD // INFERENCE WAVE" },
      webmobile: { spacing: 70, twist: 0.95, speed: 0.01, color: "#1A7DD7", label: "FIELD // INTERFACE HARMONIC" },
      iot: { spacing: 58, twist: 1.1, speed: 0.009, color: "#4BA4EE", label: "FIELD // TELEMETRY MESH" },
      growth: { spacing: 80, twist: 0.6, speed: 0.007, color: "#1A7DD7", label: "FIELD // VECTOR EXPANSION" }
    };

    let currentMode = modes.software;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const sp = w < 600 ? currentMode.spacing * 1.15 : currentMode.spacing;
      const cols = Math.ceil(w / sp) + 1;
      const rows = Math.ceil(h / sp) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * sp;
          const y = r * sp;
          const dx = x - pointer.x * w;
          const dy = y - pointer.y * h;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 340);

          const wave = Math.sin(c * 0.35 + t) * Math.cos(r * 0.35 - t * 0.7);
          const angle = wave * currentMode.twist + influence * 1.4;
          const size = 7 + influence * 10 + Math.abs(wave) * 3;
          const alpha = 0.09 + influence * 0.42;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.strokeStyle = influence > 0.2 ? currentMode.color : `rgba(242, 242, 240, ${alpha})`;
          ctx.lineWidth = influence > 0.25 ? 1.4 : 1;

          // Signature X-glyph
          ctx.beginPath();
          ctx.moveTo(-size, -size);
          ctx.lineTo(size, size);
          ctx.moveTo(size, -size);
          ctx.lineTo(-size, size);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    function loop() {
      t += currentMode.speed;
      draw();
      window.requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX / (w || 1);
      pointer.y = e.clientY / (h || 1);
      pointer.active = true;
      if (reducedMotion) draw();
    });

    document.querySelectorAll(".m-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        document.querySelectorAll(".m-cell").forEach((c) => {
          c.classList.remove("is-active");
          c.setAttribute("aria-selected", "false");
        });
        cell.classList.add("is-active");
        cell.setAttribute("aria-selected", "true");
        currentMode = modes[cell.dataset.mode] || modes.software;
        if (readout) readout.textContent = currentMode.label;
        draw();
      });
    });

    window.addEventListener("resize", resize);
    resize();
    if (!reducedMotion) loop();
  }
})();
