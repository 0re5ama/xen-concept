(function () {
  "use strict";

  const computedFont = window.getComputedStyle(document.body).fontFamily;
  console.info("[Concept C] Computed body font-family:", computedFont);

  // Mobile Menu
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      drawer.hidden = open;
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });
  }

  // Pointer-responsive kinetic X-Monolith
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = document.getElementById("x-sculpture-stage");
  const monolith = document.getElementById("x-monolith");

  if (stage && monolith && !reducedMotion) {
    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      monolith.style.transform = `translate3d(${nx * 24}px, ${ny * 24}px, 0) rotate(${nx * 14}deg)`;
    });

    stage.addEventListener("pointerleave", () => {
      monolith.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    });
  }
})();
