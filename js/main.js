/* Kaif Hossain — portfolio interactions
   Deliberately small: reveal-on-scroll, mobile menu, project filters, mailto form.
   Everything degrades gracefully without JavaScript. */

(function () {
  "use strict";

  /* ── Scroll reveal ─────────────────────────────────────────
     Adds .is-visible to each .reveal element once it enters the
     viewport. Respects prefers-reduced-motion (CSS handles it). */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ── Mobile menu ─────────────────────────────────────────── */
  var menu = document.getElementById("mobile-menu");
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");

  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("hidden", !open);
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.focus();
  }

  if (openBtn && menu) {
    openBtn.addEventListener("click", function () {
      setMenu(true);
    });
    closeBtn.addEventListener("click", function () {
      setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    menu.querySelectorAll(".mobile-link").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  /* ── Project filters ─────────────────────────────────────── */
  var filterWrap = document.getElementById("project-filters");
  var projectGrid = document.getElementById("project-grid");
  var cards = projectGrid ? projectGrid.querySelectorAll(".project-card") : [];

  if (filterWrap && cards.length) {
    filterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;

      filterWrap.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      var filter = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var categories = (card.getAttribute("data-category") || "").split(
          /\s+/,
        );
        var show = filter === "all" || categories.indexOf(filter) !== -1;
        card.style.display = show ? "" : "none";
        if (!show) {
          var video = card.querySelector("video");
          if (video && !video.paused) video.pause();
        }
      });
    });
  }

  /* ── Project node maps: illustrative, not client exports ─── */
  // Coordinates are columns (0–4) and rows (0–2). Edges carry branch labels.
  function node(type, name, detail, column, row) {
    return {
      type: type,
      name: name,
      detail: detail,
      x: 28 + column * 228,
      y: 54 + row * 154,
    };
  }
  var projectFlows = {
    "ai-recruiting-assistant": {
      nodes: [
        node(
          "trigger",
          "Document arrives",
          "A CV or job spec arrives as an attachment or file.",
          0,
          1,
        ),
        node(
          "action",
          "Sort documents",
          "Classify incoming files into CVs and job specs.",
          1,
          1,
        ),
        node(
          "decision",
          "Clear category?",
          "Check whether the file confidently fits either group.",
          2,
          1,
        ),
        node(
          "human",
          "Manual review",
          "Send unclear documents to a person for review before indexing.",
          3,
          0,
        ),
        node(
          "action",
          "Make searchable",
          "Keep searchable records linked to the original files.",
          3,
          2,
        ),
        node(
          "output",
          "Search in Slack",
          "Recruiters find a CV or job spec without digging through attachments.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3, "unclear"],
        [2, 4, "clear"],
        [3, 4, "reviewed"],
        [4, 5],
      ],
    },
    "meeting-to-action": {
      nodes: [
        node(
          "trigger",
          "Zoom call",
          "A client conversation creates a meeting recording.",
          0,
          1,
        ),
        node(
          "action",
          "Fireflies transcript",
          "Fireflies.ai supplies the Zoom transcript.",
          1,
          1,
        ),
        node(
          "action",
          "Extract actions",
          "Identify action items, deadlines mentioned, and key discussion points.",
          2,
          1,
        ),
        node(
          "action",
          "Prioritize tasks",
          "Sort extracted action items by priority.",
          3,
          1,
        ),
        node(
          "output",
          "Slack summary",
          "Prioritized follow-up reaches the representative in Slack.",
          4,
          0,
        ),
        node(
          "output",
          "Sheets log",
          "Record the meeting summary and follow-ups in Google Sheets.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4, "notify"],
        [3, 5, "record"],
      ],
    },
    "leadership-reporting": {
      nodes: [
        node(
          "trigger",
          "Project update",
          "A project status, task or open question is submitted.",
          0,
          1,
        ),
        node(
          "action",
          "Structure with Gemini",
          "Gemini turns the update into structured fields.",
          1,
          1,
        ),
        node(
          "decision",
          "Validate fields",
          "n8n checks the project match and skips blank fields.",
          2,
          1,
        ),
        node(
          "action",
          "Update Notion",
          "Apply nonblank values to the matching Notion project.",
          3,
          0,
        ),
        node(
          "action",
          "Sync dashboard",
          "Update the corresponding Google Sheets project row.",
          3,
          2,
        ),
        node(
          "output",
          "Email assignees",
          "Send relevant task details to the people responsible.",
          4,
          0,
        ),
        node(
          "output",
          "Flag decisions",
          "Send open questions to leadership for a decision.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3, "valid"],
        [2, 4, "sync"],
        [3, 5],
        [4, 6, "open items"],
      ],
    },
    "ai-booking-and-social": {
      nodes: [
        node(
          "trigger",
          "Customer message",
          "Booking intent arrives via WhatsApp, Instagram or Messenger.",
          0,
          0,
        ),
        node(
          "trigger",
          "Content input",
          "An article, spreadsheet row or form starts a separate publishing path.",
          0,
          2,
        ),
        node(
          "decision",
          "Booking intent?",
          "The assistant detects whether the customer wants an appointment.",
          1,
          0,
        ),
        node(
          "action",
          "Share Cal.com link",
          "The customer receives a booking link instead of an invented appointment.",
          2,
          0,
        ),
        node(
          "action",
          "Create media",
          "The separate content path prepares media for social publishing.",
          2,
          2,
        ),
        node(
          "output",
          "Confirm booking",
          "After the booking, send email and WhatsApp confirmations.",
          4,
          0,
        ),
        node(
          "output",
          "Publish content",
          "Publish social content, including video when appropriate.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 2],
        [2, 3, "yes"],
        [3, 5, "booked"],
        [1, 4],
        [4, 6],
      ],
    },
    "shopify-chargebacks": {
      nodes: [
        node(
          "trigger",
          "New dispute",
          "Shopify reports a new chargeback dispute.",
          0,
          1,
        ),
        node(
          "action",
          "Fetch order",
          "Look up the disputed order and its context.",
          1,
          1,
        ),
        node(
          "action",
          "Search ClickUp",
          "Check ClickUp for a case matching the dispute.",
          2,
          1,
        ),
        node(
          "decision",
          "Case exists?",
          "Choose whether to update a prior case or open a new one.",
          3,
          1,
        ),
        node(
          "output",
          "Update case",
          "Add the latest order details to the matching task.",
          4,
          0,
        ),
        node(
          "output",
          "Create case",
          "Create a new ClickUp task with the order context for review.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4, "yes"],
        [3, 5, "no"],
      ],
    },
    "creative-archive": {
      nodes: [
        node(
          "trigger",
          "Dropbox files",
          "Collect journal entries, PDFs and handwritten images in batches.",
          0,
          1,
        ),
        node(
          "action",
          "Split entries",
          "Separate multi-entry source documents into individual records.",
          1,
          1,
        ),
        node(
          "action",
          "Extract with Claude",
          "Extract text, titles, themes and editorial notes.",
          2,
          1,
        ),
        node(
          "decision",
          "Source ID exists?",
          "Check for an existing record linked to the same source file.",
          3,
          1,
        ),
        node(
          "output",
          "Skip duplicate",
          "Avoid creating another record for an existing source ID.",
          4,
          0,
        ),
        node(
          "output",
          "Create Notion entry",
          "Add a searchable entry that retains a link to the Dropbox source.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4, "yes"],
        [3, 5, "no"],
      ],
    },
    "recharge-deposit-verification": {
      nodes: [
        node(
          "trigger",
          "Customer request",
          "Collect account, carrier, amount, card code and a photo.",
          0,
          1,
        ),
        node(
          "action",
          "Check submission",
          "Check required fields, format and duplicate requests.",
          1,
          1,
        ),
        node(
          "decision",
          "Valid request?",
          "Route incomplete or duplicate entries for correction.",
          2,
          1,
        ),
        node(
          "human",
          "Fix submission",
          "A reviewer can correct a request before deciding.",
          3,
          0,
        ),
        node(
          "human",
          "Telegram review",
          "Present the request with Accept, Reject and Edit choices.",
          3,
          2,
        ),
        node(
          "output",
          "Record decision",
          "A person makes the final acceptance, rejection or edit decision.",
          4,
          2,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3, "needs work"],
        [2, 4, "valid"],
        [3, 4, "corrected"],
        [4, 5],
      ],
    },
    "whatsapp-support-demo": {
      nodes: [
        node(
          "trigger",
          "WhatsApp message",
          "A customer sends a booking request or support question.",
          0,
          1,
        ),
        node(
          "action",
          "Classify message",
          "The prototype classifies intent and drafts a reply.",
          1,
          1,
        ),
        node(
          "decision",
          "Route request",
          "Choose the booking, routine reply or human-help path.",
          2,
          1,
        ),
        node(
          "action",
          "Create demo event",
          "Booking requests create a demo calendar event.",
          3,
          0,
        ),
        node(
          "human",
          "Email staff",
          "Cases needing a person send a staff notification.",
          3,
          2,
        ),
        node(
          "output",
          "Draft reply",
          "A response is drafted for routine messages.",
          4,
          1,
        ),
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3, "booking"],
        [2, 4, "human help"],
        [2, 5, "routine"],
      ],
    },
  };
  var flowDialog = document.createElement("dialog");
  flowDialog.className = "flow-dialog";
  flowDialog.setAttribute("aria-labelledby", "flow-title");
  flowDialog.innerHTML =
    '<div class="flow-dialog__top"><div><p class="flow-dialog__eyebrow">Workflow map / selected work</p><h2 id="flow-title"></h2></div><button type="button" class="flow-dialog__close" aria-label="Close workflow map">×</button></div><p class="flow-dialog__intro">Illustrative node map based on the project description, not a client workflow export. Select a node to read its role.</p><div class="flow-legend" aria-label="Node types"><span>● Trigger</span><span>■ Action</span><span>◇ Decision</span><span>✦ Human review</span><span>↗ Output</span></div><div class="flow-viewport" tabindex="0" aria-label="Workflow diagram; scroll horizontally to see all nodes"><div class="flow-canvas"><svg class="flow-wires" viewBox="0 0 1150 530" aria-hidden="true"><defs><marker id="flow-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#758b61" stroke-width="1.7"/></marker></defs></svg><div class="flow-nodes"></div></div></div><div class="flow-inspector" aria-live="polite"></div>';
  document.body.appendChild(flowDialog);
  var flowNodes = flowDialog.querySelector(".flow-nodes");
  var flowWires = flowDialog.querySelector(".flow-wires");
  var flowInspector = flowDialog.querySelector(".flow-inspector");
  var flowClose = flowDialog.querySelector(".flow-dialog__close");
  var svgNS = "http://www.w3.org/2000/svg";
  flowClose.addEventListener("click", function () {
    flowDialog.close();
  });
  flowDialog.addEventListener("click", function (e) {
    if (e.target === flowDialog) flowDialog.close();
  });

  Object.keys(projectFlows).forEach(function (id) {
    var card = document.getElementById(id);
    if (!card) return;
    var title = card.querySelector("h3").textContent.trim();
    var container =
      id === "ai-recruiting-assistant"
        ? card.querySelector(".selected-work-feature__body")
        : card;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "project-flow-btn";
    button.textContent = "View project flowchart →";
    button.setAttribute("aria-label", "View flowchart for " + title);
    button.addEventListener("click", function () {
      flowDialog.querySelector("#flow-title").textContent = title;
      flowNodes.replaceChildren();
      flowWires
        .querySelectorAll("path.flow-wire, text.flow-edge-label")
        .forEach(function (element) {
          element.remove();
        });
      var graph = projectFlows[id];
      var nodeButtons = [];
      function selectNode(index) {
        nodeButtons.forEach(function (item, i) {
          item.classList.toggle("is-selected", i === index);
          item.setAttribute("aria-pressed", String(i === index));
        });
        var selected = graph.nodes[index];
        flowInspector.replaceChildren();
        var label = document.createElement("span");
        label.className = "flow-inspector__type";
        label.textContent =
          selected.type + " / " + String(index + 1).padStart(2, "0");
        var heading = document.createElement("strong");
        heading.textContent = selected.name;
        var description = document.createElement("p");
        description.textContent = selected.detail;
        flowInspector.append(label, heading, description);
      }
      graph.edges.forEach(function (edge) {
        var from = graph.nodes[edge[0]];
        var to = graph.nodes[edge[1]];
        var x1 = from.x + 182;
        var y1 = from.y + 53;
        var x2 = to.x - 4;
        var y2 = to.y + 53;
        var bend = (x1 + x2) / 2;
        var path = document.createElementNS(svgNS, "path");
        path.setAttribute("class", "flow-wire");
        if (from.x === to.x && from.y < to.y) {
          x1 = from.x + 91;
          y1 = from.y + 106;
          x2 = to.x + 91;
          y2 = to.y - 4;
          bend = x1;
          path.setAttribute("d", "M " + x1 + " " + y1 + " L " + x2 + " " + y2);
        } else {
          path.setAttribute(
            "d",
            "M " +
              x1 +
              " " +
              y1 +
              " C " +
              bend +
              " " +
              y1 +
              ", " +
              bend +
              " " +
              y2 +
              ", " +
              x2 +
              " " +
              y2,
          );
        }
        path.setAttribute("marker-end", "url(#flow-arrowhead)");
        flowWires.appendChild(path);
        if (edge[2]) {
          var tag = document.createElementNS(svgNS, "text");
          tag.setAttribute("class", "flow-edge-label");
          tag.setAttribute("x", String(bend));
          tag.setAttribute("y", String((y1 + y2) / 2 - 9));
          tag.setAttribute("text-anchor", "middle");
          tag.textContent = edge[2];
          flowWires.appendChild(tag);
        }
      });
      graph.nodes.forEach(function (step, index) {
        var item = document.createElement("button");
        item.type = "button";
        item.className = "flow-node flow-node--" + step.type;
        item.style.left = step.x + "px";
        item.style.top = step.y + "px";
        item.setAttribute(
          "aria-label",
          step.type + ": " + step.name + ". " + step.detail,
        );
        var kind = document.createElement("span");
        kind.className = "flow-node__kind";
        kind.textContent = step.type;
        var name = document.createElement("strong");
        name.textContent = step.name;
        var detail = document.createElement("small");
        detail.textContent = step.detail;
        item.append(kind, name, detail);
        item.addEventListener("click", function () {
          selectNode(index);
        });
        nodeButtons.push(item);
        flowNodes.appendChild(item);
      });
      selectNode(0);
      flowDialog.showModal();
      var viewport = flowDialog.querySelector(".flow-viewport");
      viewport.scrollLeft = 0;
      viewport.scrollTop = Math.max(0, graph.nodes[0].y - 70);
      flowClose.focus();
    });
    container.appendChild(button);
  });

  /* ── Netlify Forms (native POST remains the no-JS fallback) ─ */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var submit = form.querySelector('[type="submit"]');
      submit.disabled = true;
      if (status) {
        status.textContent = "Sending your brief…";
        status.className = "text-sm text-ink-muted";
      }
      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Submission failed");
          form.reset();
          if (status) {
            status.textContent =
              "Your brief was sent. Thank you — I’ll be in touch.";
            status.className = "text-sm text-success";
          }
        })
        .catch(function () {
          if (status) {
            status.textContent = "Could not send your brief. Please try again.";
            status.className = "text-sm text-ink";
          }
        })
        .finally(function () {
          submit.disabled = false;
        });
    });
  }

  /* ── Footer year ─────────────────────────────────────────── */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
