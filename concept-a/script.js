(function () {
  "use strict";

  // Verify Lato computed font in browser console
  const computedFont = window.getComputedStyle(document.body).fontFamily;
  console.info("[Concept A] Computed body font-family:", computedFont);

  // Mobile Menu
  const menuBtn = document.getElementById("menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Subtle scroll-linked X-axis shift (respects reduced motion)
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const xSvg = document.getElementById("x-axis-svg");
  if (xSvg && !reducedMotion) {
    window.addEventListener(
      "scroll",
      () => {
        const shift = Math.min(window.scrollY * 0.08, 60);
        xSvg.style.transform = `translate3d(0, ${shift}px, 0)`;
      },
      { passive: true }
    );
  }

  // Accordion for Disciplines
  const items = document.querySelectorAll(".discipline-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".discipline-trigger");
    const body = item.querySelector(".discipline-body");
    const icon = item.querySelector(".d-toggle");
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      items.forEach((other) => {
        other.querySelector(".discipline-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".discipline-body").hidden = true;
        other.querySelector(".d-toggle").textContent = "+";
      });
      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        body.hidden = false;
        icon.textContent = "\u2212";
      }
    });
  });

  // XenLogix Editorial Schematic
  const xlxData = [
    {
      title: "01. Waybill Creation & Intake",
      desc: "Shipments enter the network with structured merchant accounts, barcode manifests, and automated route tagging.",
      leftLabel: "Origin",
      leftVal: "Kathmandu Central Hub",
      rightLabel: "Control",
      rightVal: "Automated Manifest Verification"
    },
    {
      title: "02. Hub Sorting & Line-Haul",
      desc: "Regional bags are scanned, grouped by corridor, and tracked across transit checkpoints with zero spreadsheet handoffs.",
      leftLabel: "Corridor",
      leftVal: "Valley to Pokhara / Regional",
      rightLabel: "Visibility",
      rightVal: "Live Branch Status Ledger"
    },
    {
      title: "03. Last-Mile Delivery & Settlement",
      desc: "Riders capture digital proof of delivery while COD and corporate invoices reconcile directly into business accounts.",
      leftLabel: "Completion",
      leftVal: "Digital POD + Timestamp",
      rightLabel: "Accounting",
      rightVal: "Automated COD Reconciliation"
    }
  ];

  const xlxStage = document.getElementById("xlx-stage");
  const xlxTabs = document.querySelectorAll("[data-xlx]");
  function renderXlx(idx) {
    const d = xlxData[idx];
    xlxTabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
    xlxStage.innerHTML = `
      <h4>${d.title}</h4>
      <p>${d.desc}</p>
      <div class="schematic-meta">
        <div><span>${d.leftLabel}</span><strong>${d.leftVal}</strong></div>
        <div><span>${d.rightLabel}</span><strong>${d.rightVal}</strong></div>
      </div>
    `;
  }
  xlxTabs.forEach((t) => t.addEventListener("click", () => renderXlx(Number(t.dataset.xlx))));
  renderXlx(0);

  // XenShop Editorial Schematic
  const xshData = [
    {
      title: "01. Natural-Language Product Discovery",
      desc: "Customers ask for products in everyday language on social messaging. XenShop matches intent against live catalog inventory.",
      leftLabel: "Channel",
      leftVal: "Social Messaging Platforms",
      rightLabel: "Engine",
      rightVal: "Context-Aware Catalog Match"
    },
    {
      title: "02. Delivery & Automated Order Capture",
      desc: "Delivery zones, pricing, and payment preferences are confirmed inside the chat, generating a structured order automatically.",
      leftLabel: "Output",
      leftVal: "Validated Order Record",
      rightLabel: "Speed",
      rightVal: "Instant 24/7 Response"
    },
    {
      title: "03. Seamless Human Handoff",
      desc: "When a buyer requests bulk pricing or bespoke terms, XenShop pauses automation and hands the full context to a live agent.",
      leftLabel: "Escalation",
      leftVal: "Zero Context Loss",
      rightLabel: "Control",
      rightVal: "Human-in-the-Loop Desk"
    }
  ];

  const xshStage = document.getElementById("xsh-stage");
  const xshTabs = document.querySelectorAll("[data-xsh]");
  function renderXsh(idx) {
    const d = xshData[idx];
    xshTabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
    xshStage.innerHTML = `
      <h4>${d.title}</h4>
      <p>${d.desc}</p>
      <div class="schematic-meta">
        <div><span>${d.leftLabel}</span><strong>${d.leftVal}</strong></div>
        <div><span>${d.rightLabel}</span><strong>${d.rightVal}</strong></div>
      </div>
    `;
  }
  xshTabs.forEach((t) => t.addEventListener("click", () => renderXsh(Number(t.dataset.xsh))));
  renderXsh(0);
})();
