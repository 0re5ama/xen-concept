(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const menuLabel = menuBtn ? menuBtn.querySelector(".menu-btn-label") : null;

  function setDrawerOpen(isOpen) {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    if (menuLabel) menuLabel.textContent = isOpen ? "Close" : "Menu";
    drawer.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!open);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 920 && menuBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Cut-Paper X Sculpture — Deliberate Spring-Damped Pointer Parallax
     ------------------------------------------------------------------------ */
  const stage = document.getElementById("x-sculpture-stage");
  const layers = stage ? Array.from(stage.querySelectorAll(".x-layer")) : [];

  if (stage && layers.length && !reducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function renderSculpture() {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0.5");
        const tx = currentX * 22 * depth;
        const ty = currentY * 18 * depth;
        const rot = currentX * 3.8 * depth;
        layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });

      const settled =
        Math.abs(targetX - currentX) < 0.0015 &&
        Math.abs(targetY - currentY) < 0.0015;

      if (!settled) {
        rafId = window.requestAnimationFrame(renderSculpture);
      } else {
        rafId = null;
      }
    }

    function kick() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderSculpture);
      }
    }

    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      kick();
    });

    stage.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      kick();
    });
  }

  /* ------------------------------------------------------------------------
     3. Capabilities Editorial Accordion (Single-open refinement over <details>)
     ------------------------------------------------------------------------ */
  const accordion = document.getElementById("capability-accordion");
  if (accordion) {
    const items = Array.from(accordion.querySelectorAll("details.band-item"));
    items.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. XenLogix Interactive Route Schematic
     ------------------------------------------------------------------------ */
  const xlxStages = [
    {
      x2: 58,
      code: "STAGE 01 // SHIPMENT INTAKE",
      module: "Client Portal & Barcode Generation",
      desc: "Merchants book pickups through their portal or API; XenLogix generates trackable airway bills, calculates zone tariffs, and logs initial custody."
    },
    {
      x2: 172,
      code: "STAGE 02 // HUB SORT & MANIFEST",
      module: "Multi-Branch Bagging & Transit",
      desc: "Incoming parcels are scanned at origin hubs, grouped into destination manifests, and tracked between regional branches with clear chain-of-custody logs."
    },
    {
      x2: 288,
      code: "STAGE 03 // RIDER DISPATCH",
      module: "Delivery Runsheets & Live Updates",
      desc: "Destination hubs assign zone runsheets to riders with customer details, delivery status updates, rescheduling reasons, and SMS or portal visibility."
    },
    {
      x2: 402,
      code: "STAGE 04 // DELIVERY & COD SETTLEMENT",
      module: "Proof of Delivery & Merchant Ledger",
      desc: "Completed deliveries reconcile cash-on-delivery collections, service charges, and merchant payout statements in one auditable operational ledger."
    }
  ];

  const xlxTabs = Array.from(document.querySelectorAll("[data-xlx-stage]"));
  const xlxNodes = Array.from(document.querySelectorAll(".xlx-node"));
  const xlxLine = document.getElementById("xlx-progress-line");
  const xlxCode = document.getElementById("xlx-code");
  const xlxModule = document.getElementById("xlx-module");
  const xlxDesc = document.getElementById("xlx-desc");

  function setXlxStage(idx) {
    const stageData = xlxStages[idx];
    if (!stageData) return;

    xlxTabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    xlxNodes.forEach((node, i) => {
      node.classList.toggle("is-active", i <= idx);
    });

    if (xlxLine) xlxLine.setAttribute("x2", String(stageData.x2));
    if (xlxCode) xlxCode.textContent = stageData.code;
    if (xlxModule) xlxModule.textContent = stageData.module;
    if (xlxDesc) xlxDesc.textContent = stageData.desc;
  }

  xlxTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.xlxStage || "0", 10);
      setXlxStage(idx);
    });
  });

  xlxNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = parseInt(node.dataset.node || "0", 10);
      setXlxStage(idx);
    });
  });

  /* ------------------------------------------------------------------------
     5. XenShop Interactive Conversation Transcript Focus
     ------------------------------------------------------------------------ */
  const xshStatusCopy = [
    "Active focus: Catalog-grounded product inquiry & intent recognition",
    "Active focus: Real-time stock check & zone delivery information",
    "Active focus: Automated order capture directly from customer messaging",
    "Active focus: Seamless escalation to human staff with full conversation context"
  ];

  const xshTabs = Array.from(document.querySelectorAll("[data-xsh-stage]"));
  const xshLines = Array.from(document.querySelectorAll("[data-xsh-line]"));
  const xshStatusText = document.getElementById("xsh-status-text");

  function setXshStage(idx) {
    xshTabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    xshLines.forEach((line, i) => {
      line.classList.toggle("is-highlighted", i === idx);
    });

    if (xshStatusText && xshStatusCopy[idx]) {
      xshStatusText.textContent = xshStatusCopy[idx];
    }
  }

  xshTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.xshStage || "0", 10);
      setXshStage(idx);
    });
  });

  xshLines.forEach((line) => {
    line.addEventListener("click", () => {
      const idx = parseInt(line.dataset.xshLine || "0", 10);
      setXshStage(idx);
    });
  });

  /* ------------------------------------------------------------------------
     6. Product Walkthrough Pre-selection into Inquiry Form
     ------------------------------------------------------------------------ */
  const topicSelect = document.getElementById("inq-topic");
  document.querySelectorAll("[data-inquiry-topic]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const topic = trigger.getAttribute("data-inquiry-topic");
      if (topicSelect && topic) {
        topicSelect.value = topic;
        topicSelect.removeAttribute("aria-invalid");
        const err = document.getElementById("inq-topic-error");
        if (err) err.textContent = "";
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Project Inquiry Form — Accessible Client-Side Validation & Handoff
     ------------------------------------------------------------------------ */
  const form = document.getElementById("inquiry-form");
  const previewBox = document.getElementById("inquiry-preview");
  const previewSummary = document.getElementById("preview-summary");
  const previewMailto = document.getElementById("preview-mailto");
  const previewCopy = document.getElementById("preview-copy");
  const previewReset = document.getElementById("preview-reset");

  if (form) {
    const fields = {
      name: {
        el: document.getElementById("inq-name"),
        err: document.getElementById("inq-name-error"),
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name.")
      },
      email: {
        el: document.getElementById("inq-email"),
        err: document.getElementById("inq-email-error"),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ""
            : "Please enter a valid work email address."
      },
      topic: {
        el: document.getElementById("inq-topic"),
        err: document.getElementById("inq-topic-error"),
        validate: (v) => (v.trim() ? "" : "Please select a discipline or platform.")
      },
      brief: {
        el: document.getElementById("inq-brief"),
        err: document.getElementById("inq-brief-error"),
        validate: (v) =>
          v.trim().length >= 16
            ? ""
            : "Please share at least a short sentence describing your project or goals."
      }
    };

    function validateField(key) {
      const f = fields[key];
      if (!f || !f.el) return true;
      const msg = f.validate(f.el.value);
      if (msg) {
        f.el.setAttribute("aria-invalid", "true");
        if (f.err) f.err.textContent = msg;
        return false;
      }
      f.el.removeAttribute("aria-invalid");
      if (f.err) f.err.textContent = "";
      return true;
    }

    Object.keys(fields).forEach((key) => {
      const el = fields[key].el;
      if (!el) return;
      el.addEventListener("blur", () => validateField(key));
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true") {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let firstInvalid = null;
      Object.keys(fields).forEach((key) => {
        const ok = validateField(key);
        if (!ok && !firstInvalid) {
          firstInvalid = fields[key].el;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const nameVal = fields.name.el.value.trim();
      const emailVal = fields.email.el.value.trim();
      const orgEl = document.getElementById("inq-org");
      const orgVal = orgEl ? orgEl.value.trim() : "";
      const topicVal = fields.topic.el.value.trim();
      const briefVal = fields.brief.el.value.trim();

      const summaryText = [
        `To: info@xenith.com.np`,
        `Subject: Project Inquiry — ${topicVal}`,
        ``,
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        orgVal ? `Organization: ${orgVal}` : null,
        `Area of Focus: ${topicVal}`,
        ``,
        `Project Brief:`,
        briefVal
      ]
        .filter((line) => line !== null)
        .join("\n");

      if (previewSummary) previewSummary.textContent = summaryText;

      if (previewMailto) {
        const subject = encodeURIComponent(`Project Inquiry — ${topicVal}`);
        const body = encodeURIComponent(
          `Name: ${nameVal}\nEmail: ${emailVal}${orgVal ? `\nOrganization: ${orgVal}` : ""}\nArea of Focus: ${topicVal}\n\nProject Brief:\n${briefVal}`
        );
        previewMailto.href = `mailto:info@xenith.com.np?subject=${subject}&body=${body}`;
      }

      if (previewBox) {
        previewBox.hidden = false;
        previewBox.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      }
    });

    if (previewReset) {
      previewReset.addEventListener("click", () => {
        if (previewBox) previewBox.hidden = true;
        if (fields.name.el) fields.name.el.focus();
      });
    }

    if (previewCopy && previewSummary) {
      previewCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(previewSummary.textContent || "");
          previewCopy.textContent = "Copied to Clipboard";
          window.setTimeout(() => {
            previewCopy.textContent = "Copy Brief";
          }, 2200);
        } catch (_err) {
          previewCopy.textContent = "Select & Copy Above";
        }
      });
    }
  }
})();
