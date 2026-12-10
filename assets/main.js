/* Site behaviour: placeholder injection, nav state, lead forms.
   No dependencies, no build step. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var business = SITE.business || {};
  var rates = SITE.rates || {};
  var formCfg = SITE.form || {};
  var NOT_CONNECTED_NOTE =
    "This form is not connected yet. It opens a pre-filled email instead — " +
    "replace `form.endpoint` in assets/config.js to collect leads automatically.";

  function get(path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, SITE);
  }

  function digits(value) {
    return String(value || "").replace(/[^\d+]/g, "");
  }

  /* ---------- Fill placeholders ---------- */

  function fillPlaceholders() {
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var value = get(el.getAttribute("data-site"));
      if (typeof value === "string" && value) el.textContent = value;
    });

    document.querySelectorAll("[data-site-href]").forEach(function (el) {
      var key = el.getAttribute("data-site-href");
      var value = get(key);
      if (!value) return;
      if (key.indexOf("phone") > -1) el.setAttribute("href", "tel:" + digits(business.phoneDial || value));
      else if (key.indexOf("email") > -1) el.setAttribute("href", "mailto:" + value);
      else if (key.indexOf("whatsapp") > -1) el.setAttribute("href", "https://wa.me/" + digits(value));
      else el.setAttribute("href", value);
      if (key.indexOf("whatsapp") > -1) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      }
    });

    document.querySelectorAll("[data-site-address]").forEach(function (el) {
      var lines = business.address || [];
      el.innerHTML = "";
      lines.forEach(function (line) {
        var span = document.createElement("span");
        span.textContent = line;
        el.appendChild(span);
        el.appendChild(document.createElement("br"));
      });
    });

    document.querySelectorAll("[data-site-text]").forEach(function (el) {
      if (el.textContent.indexOf("[Your Company]") > -1 && business.name) {
        el.textContent = el.textContent.replace(/\[Your Company\]/g, business.name);
      }
    });

    var yearEls = document.querySelectorAll("[data-year]");
    yearEls.forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    // Keep page titles consistent with the business name.
    if (business.name) {
      document.title = document.title.replace(/\[Your Company\]/g, business.name);
    }
  }

  /* ---------- Current nav item ---------- */

  function markCurrentPage() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var group = document.body.getAttribute("data-nav");
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop();
      if (href === path || (group && a.getAttribute("data-nav") === group)) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Lead forms ---------- */

  function buildMailto(form, data) {
    var subject = "Website enquiry — " + (data.service || "General");
    var lines = [
      "Name: " + (data.name || ""),
      "Phone: " + (data.phone || ""),
      "Email: " + (data.email || ""),
      "City: " + (data.city || ""),
      "Service interest: " + (data.service || ""),
      "",
      "Message:",
      data.message || "(none)"
    ];
    return (
      "mailto:" +
      (business.email || "") +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  function setStatus(form, message, tone) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.className = "form-status is-visible " + (tone || "");
    status.innerHTML = message;
  }

  function readForm(form) {
    var data = {};
    new FormData(form).forEach(function (value, key) {
      data[key] = typeof value === "string" ? value.trim() : value;
    });
    return data;
  }

  function bindForms() {
    document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
      var select = form.querySelector('select[name="service"]');
      var preset = form.getAttribute("data-service");
      if (select && preset) select.value = preset;

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var data = readForm(form);
        var submit = form.querySelector('button[type="submit"]');
        var mailto = buildMailto(form, data);

        if (!formCfg.endpoint || !formCfg.connected) {
          setStatus(
            form,
            NOT_CONNECTED_NOTE +
              '<br><a href="' + mailto + '">Open the email draft with your details</a>' +
              " — or call <a href=\"tel:" + digits(business.phoneDial || business.phone) + "\">" +
              (business.phone || "") +
              "</a>.",
            "warn"
          );
          var link = form.querySelector(".form-status a");
          if (link) link.focus();
          return;
        }

        if (submit) {
          submit.disabled = true;
          submit.textContent = "Sending…";
        }

        fetch(formCfg.endpoint, {
          method: formCfg.method || "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            if (select && preset) select.value = preset;
            setStatus(form, "Thanks — your enquiry is with us. We usually reply within one working day.", "ok");
          })
          .catch(function () {
            setStatus(
              form,
              "We could not send that just now. Please call " +
                (business.phone || "us") +
                ' or <a href="' + mailto + '">email us your details</a>.',
              "warn"
            );
          })
          .then(function () {
            if (submit) {
              submit.disabled = false;
              submit.textContent = "Send enquiry";
            }
          });
      });
    });
  }

  function boot() {
    fillPlaceholders();
    markCurrentPage();
    bindForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
