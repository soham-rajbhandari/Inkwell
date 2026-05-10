(function () {
  "use strict";

  var API_ORIGIN = window.AUTH_API_ORIGIN || "http://127.0.0.1:8000";

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function showToast(message, type) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.className = "toast show " + (type || "");
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove("show");
    }, 3800);
  }

  function setFieldError(fieldId, message) {
    var input = document.getElementById(fieldId);
    var err = document.getElementById(fieldId + "-error");
    if (!input || !err) return;
    if (message) {
      err.innerHTML =
        '<svg class="auth-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/></svg><span>' +
        message +
        "</span>";
      err.classList.add("is-visible");
      input.setAttribute("aria-invalid", "true");
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
    } else {
      err.classList.remove("is-visible");
      err.textContent = "";
      input.removeAttribute("aria-invalid");
      input.classList.remove("is-invalid");
    }
  }

  function markValid(fieldId, valid) {
    var input = document.getElementById(fieldId);
    if (!input) return;
    if (valid) {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    } else {
      input.classList.remove("is-valid");
    }
  }

  function wirePasswordToggle(btnId, inputId) {
    var btn = document.getElementById(btnId);
    var input = document.getElementById(inputId);
    if (!btn || !input) return;
    btn.addEventListener("click", function () {
      var shown = input.type === "text";
      input.type = shown ? "password" : "text";
      var visible = input.type === "text";
      btn.setAttribute("aria-pressed", visible ? "true" : "false");
      var labelEl = btn.querySelector(".toggle-password-label");
      if (labelEl) {
        labelEl.textContent = visible ? "Hide" : "Show";
      } else {
        btn.textContent = visible ? "Hide" : "Show";
      }
      btn.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    });
  }

  function validateEmail(value) {
    var v = (value || "").trim();
    if (!v) return "Enter your email address.";
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    return ok ? "" : "Enter a valid email address.";
  }

  function validatePasswordLogin(value) {
    if (!value) return "Enter your password.";
    return "";
  }

  function scorePassword(pw) {
    var s = 0;
    if (!pw) return 0;
    if (pw.length >= 8) s++;
    if (pw.length >= 12) s++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
    if (/\d/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return Math.min(s, 4);
  }

  function validatePasswordRegister(pw) {
    if (!pw) return "Choose a password.";
    if (pw.length < 8) return "Use at least 8 characters.";
    if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw))
      return "Include uppercase and lowercase letters.";
    if (!/\d/.test(pw)) return "Include at least one number.";
    return "";
  }

  function updateStrengthMeter(pw) {
    var fill = document.getElementById("strengthFill");
    var label = document.getElementById("strengthLabel");
    if (!fill || !label) return;
    var score = scorePassword(pw);
    fill.className = "strength-fill";
    label.className = "strength-label";
    if (!pw) {
      label.textContent = "Use 8+ characters with mixed case and a number.";
      return;
    }
    if (score <= 1) {
      fill.classList.add("weak");
      label.classList.add("weak");
      label.textContent = "Weak — add length and variety.";
    } else if (score <= 3) {
      fill.classList.add("fair");
      label.classList.add("fair");
      label.textContent = "Fair — you're almost there.";
    } else {
      fill.classList.add("strong");
      label.classList.add("strong");
      label.textContent = "Strong password.";
    }
  }

  function setGlobalAlert(el, type, message) {
    if (!el) return;
    el.className = "auth-alert is-visible auth-alert--" + type;
    el.innerHTML =
      (type === "error"
        ? '<svg class="auth-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>'
        : '<svg class="auth-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>') +
      "<span>" +
      message +
      "</span>";
  }

  function clearGlobalAlert(el) {
    if (!el) return;
    el.className = "auth-alert";
    el.innerHTML = "";
  }

  /* ---------- Login ---------- */
  function initLoginPage() {
    var form = document.getElementById("loginForm");
    if (!form) return;

    var alertEl = document.getElementById("authAlert");
    wirePasswordToggle("toggleLoginPassword", "password");

    qsa("#email, #password").forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.id === "email") {
          var em = validateEmail(input.value);
          setFieldError("email", em);
          markValid("email", !em);
        } else {
          var pe = validatePasswordLogin(input.value);
          setFieldError("password", pe);
          markValid("password", !pe);
        }
      });
      input.addEventListener("input", function () {
        setFieldError(input.id, "");
        input.classList.remove("is-valid");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearGlobalAlert(alertEl);

      var email = qs("#email").value.trim();
      var password = qs("#password").value;

      var ee = validateEmail(email);
      var pe = validatePasswordLogin(password);
      setFieldError("email", ee);
      setFieldError("password", pe);
      markValid("email", !ee);
      markValid("password", !pe);
      if (ee || pe) return;

      var btn = qs("#loginSubmit");
      btn.classList.add("is-loading");
      btn.disabled = true;

      fetch(API_ORIGIN + "/user/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password }),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
        })
        .then(function (result) {
          btn.classList.remove("is-loading");
          btn.disabled = false;

          if (result.ok && result.data.access) {
            localStorage.setItem("token", result.data.access);
            if (result.data.refresh) {
              localStorage.setItem("refresh", result.data.refresh);
            }
            setGlobalAlert(alertEl, "success", "Signed in successfully. Redirecting…");
            showToast("Welcome back.", "success");
            setTimeout(function () {
              window.location.href = "index.html";
            }, 600);
          } else {
            var msg =
              (result.data && (result.data.detail || result.data.message)) ||
              "Could not sign in. Check your credentials.";
            if (typeof msg !== "string") msg = "Could not sign in.";
            setGlobalAlert(alertEl, "error", msg);
            showToast(msg, "error");
          }
        })
        .catch(function () {
          btn.classList.remove("is-loading");
          btn.disabled = false;
          var msg = "Network error. Is the API running?";
          setGlobalAlert(alertEl, "error", msg);
          showToast(msg, "error");
        });
    });
  }

  /* ---------- Register ---------- */
  function initRegisterPage() {
    var form = document.getElementById("signupForm");
    if (!form) return;

    var alertEl = document.getElementById("authAlert");
    wirePasswordToggle("toggleRegPassword", "password");
    wirePasswordToggle("toggleRegPassword2", "password2");

    var pw = qs("#password");
    if (pw) {
      pw.addEventListener("input", function () {
        updateStrengthMeter(pw.value);
        setFieldError("password", "");
        pw.classList.remove("is-valid");
      });
    }

    var termsCb = qs("#terms");
    if (termsCb) {
      termsCb.addEventListener("change", function () {
        var te = qs("#terms-error");
        if (te && termsCb.checked) {
          te.textContent = "";
          te.classList.remove("is-visible");
        }
      });
    }

    qsa(
      "#email, #password, #password2, #first_name, #last_name, #address"
    ).forEach(function (input) {
      input.addEventListener("blur", function () {
        runRegisterFieldValidation(input.id, true);
      });
      input.addEventListener("input", function () {
        if (input.id !== "password") {
          setFieldError(input.id, "");
          input.classList.remove("is-valid");
        }
        if (input.id === "password2" || input.id === "password") {
          setFieldError("password2", "");
          qs("#password2").classList.remove("is-valid");
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearGlobalAlert(alertEl);

      var ids = ["email", "first_name", "last_name", "password", "password2"];
      var ok = true;
      ids.forEach(function (id) {
        if (!runRegisterFieldValidation(id, false)) ok = false;
      });

      var addr = qs("#address");
      if (addr && addr.value.trim().length > 0 && addr.value.trim().length < 3) {
        setFieldError("address", "Address looks too short.");
        ok = false;
      } else if (addr) {
        setFieldError("address", "");
        markValid("address", !!addr.value.trim());
      }

      var terms = qs("#terms");
      var termsErr = qs("#terms-error");
      if (terms && termsErr) {
        if (!terms.checked) {
          termsErr.textContent = "Please accept the terms to continue.";
          termsErr.classList.add("is-visible");
          ok = false;
        } else {
          termsErr.textContent = "";
          termsErr.classList.remove("is-visible");
        }
      }

      if (!ok) return;

      var btn = qs("#signupSubmit");
      btn.classList.add("is-loading");
      btn.disabled = true;

      var body = {
        email: qs("#email").value.trim(),
        password: qs("#password").value,
        first_name: qs("#first_name").value.trim(),
        last_name: qs("#last_name").value.trim(),
        address: (qs("#address") && qs("#address").value.trim()) || "hi",
      };

      fetch(API_ORIGIN + "/user/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
        })
        .then(function (result) {
          btn.classList.remove("is-loading");
          btn.disabled = false;

          if (result.ok) {
            setGlobalAlert(
              alertEl,
              "success",
              "Account created. You can sign in with your email and password."
            );
            showToast("Account created.", "success");
            form.reset();
            qsa(".form-control").forEach(function (c) {
              c.classList.remove("is-valid", "is-invalid");
            });
            updateStrengthMeter("");
          } else {
            var msg = flattenErrorPayload(result.data);
            setGlobalAlert(alertEl, "error", msg);
            showToast(msg, "error");
          }
        })
        .catch(function () {
          btn.classList.remove("is-loading");
          btn.disabled = false;
          var msg = "Network error. Is the API running?";
          setGlobalAlert(alertEl, "error", msg);
          showToast(msg, "error");
        });
    });
  }

  function flattenErrorPayload(data) {
    if (!data) return "Registration failed.";
    if (typeof data === "string") return data;
    if (data.detail) return typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail);
    var parts = [];
    Object.keys(data).forEach(function (k) {
      var v = data[k];
      if (Array.isArray(v)) parts.push(k + ": " + v.join(", "));
      else parts.push(k + ": " + v);
    });
    return parts.length ? parts.join(" ") : "Registration failed.";
  }

  function runRegisterFieldValidation(fieldId, touchOnlySuccess) {
    var val = "";
    var input = document.getElementById(fieldId);
    if (!input) return true;

    switch (fieldId) {
      case "email":
        val = validateEmail(input.value);
        break;
      case "first_name":
      case "last_name":
        val = (input.value || "").trim().length < 2 ? "Enter at least 2 characters." : "";
        break;
      case "password":
        val = validatePasswordRegister(input.value);
        updateStrengthMeter(input.value);
        break;
      case "password2":
        val =
          input.value !== qs("#password").value ? "Passwords do not match." : "";
        break;
      default:
        val = "";
    }

    setFieldError(fieldId, val);
    if (!val) markValid(fieldId, true);
    else if (!touchOnlySuccess) markValid(fieldId, false);

    return !val;
  }

  function initNavToggle() {
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        links.classList.toggle("open");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavToggle();
    initLoginPage();
    initRegisterPage();
  });
})();
