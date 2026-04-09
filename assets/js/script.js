(function () {
  "use strict";

  /* Text reveal — titles from above, body copy from below (IntersectionObserver) */
  (function initTextReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var titleSel =
      "main h1, main h2, main h3, main h4, main h5, main h6, main .section-kicker, main .welcome-kicker, main .page-hero-kicker, main .home-faq-kicker, main .home-process-kicker, main .blog-post-meta, main .home-faq-item summary, main .home-stat-value, footer .footer-section h3";
    var bodySel =
      "main p:not(.section-kicker):not(.welcome-kicker):not(.page-hero-kicker):not(.home-faq-kicker):not(.home-process-kicker), main .services-subtitle, main .contact-subtitle, main .blog-meta, main .blog-post-dek, main .blog-post-lead, main blockquote, main figcaption, main label, main .home-stat-label, main .info-item p, main ul.highlights-list li, main .blog-post-prose li, footer .footer-section p, footer .footer-section a";

    document.documentElement.classList.add("reveal-motion");

    function markVisible(el) {
      el.classList.add("is-visible");
    }

    function isNearViewport(el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      return r.top < vh * 0.9 && r.bottom > -48;
    }

    function skipEl(el) {
      return el.closest(".popup, #popup");
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    document.querySelectorAll(titleSel).forEach(function (el) {
      if (skipEl(el)) return;
      el.classList.add("text-reveal-title");
      if (isNearViewport(el)) markVisible(el);
      else io.observe(el);
    });

    document.querySelectorAll(bodySel).forEach(function (el) {
      if (skipEl(el)) return;
      if (el.classList.contains("text-reveal-title")) return;
      el.classList.add("text-reveal-body");
      if (isNearViewport(el)) markVisible(el);
      else io.observe(el);
    });
  })();

  /* Sticky header shadow */
  var header = document.querySelector(".site-header");
  if (header) {
    var setStuck = function () {
      header.classList.toggle("is-stuck", window.scrollY > 12);
    };
    setStuck();
    window.addEventListener("scroll", setStuck, { passive: true });
  }

  /* Mobile nav */
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");
  var desktopNavMq = window.matchMedia("(min-width: 901px)");
  function closeNavIfDesktop() {
    if (desktopNavMq.matches && navMenu && navToggle) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  }
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
    if (typeof desktopNavMq.addEventListener === "function") {
      desktopNavMq.addEventListener("change", closeNavIfDesktop);
    } else if (typeof desktopNavMq.addListener === "function") {
      desktopNavMq.addListener(closeNavIfDesktop);
    }
    window.addEventListener("resize", closeNavIfDesktop);
  }

  /* About slider */
  var slides = document.querySelectorAll(".slide");
  var dots = document.querySelectorAll(".about-dot");
  var prevBtn = document.querySelector(".about-navigation .prev");
  var nextBtn = document.querySelector(".about-navigation .next");
  var currentSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === currentSlide);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("active", i === currentSlide);
    });
  }

  if (slides.length) {
    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        showSlide(currentSlide - 1);
      });
    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        showSlide(currentSlide + 1);
      });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        showSlide(i);
      });
    });
  }

  /* Service card flip */
  document.querySelectorAll(".service-card .read-more").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var card = btn.closest(".service-card");
      if (card) card.classList.add("flipped");
    });
  });
  document.querySelectorAll(".service-card .back-button").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var card = btn.closest(".service-card");
      if (card) card.classList.remove("flipped");
    });
  });

  /* Highlights popup */
  var popupData = {
    residential: {
      title: "Residential Builds",
      description:
        "Custom homes tailored to your lifestyle. We guide you from design through move-in with clear communication and craftsmanship you can trust.",
    },
    subdivision: {
      title: "Low-Rise to Mid-Rise Subdivisions",
      description:
        "Modern, functional communities built with long-term value in mind—coordinated schedules, quality control, and partnerships with developers.",
    },
    commercial: {
      title: "Commercial Construction",
      description:
        "Durable, code-ready spaces for offices, retail, and mixed use. We align timelines and budgets with your business goals.",
    },
    renovation: {
      title: "Renovations & Remodels",
      description:
        "Transform existing spaces with minimal disruption. Planning, permits, and finishes handled with care.",
    },
    garden: {
      title: "New Garden Suite Unit",
      description:
        "Unlock your property’s potential with a secondary suite designed for comfort, compliance, and rental or family flexibility.",
    },
  };

  window.openPopup = function (key) {
    var data = popupData[key];
    var popup = document.getElementById("popup");
    var titleEl = document.getElementById("popup-title");
    var descEl = document.getElementById("popup-description");
    if (!data || !popup || !titleEl || !descEl) return;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    popup.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closePopup = function () {
    var popup = document.getElementById("popup");
    if (popup) {
      popup.classList.remove("open");
      document.body.style.overflow = "";
    }
  };

  var popupEl = document.getElementById("popup");
  if (popupEl) {
    popupEl.addEventListener("click", function (e) {
      if (e.target === popupEl) closePopup();
    });
  }

  /* Contact form — EmailJS optional */
  var contactForm = document.getElementById("contactForm");
  var emailjsInited = false;
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var self = contactForm;

      if (typeof emailjs !== "undefined") {
        var publicKey = self.getAttribute("data-emailjs-public-key");
        var serviceId = self.getAttribute("data-emailjs-service");
        var templateId = self.getAttribute("data-emailjs-template");
        if (publicKey && serviceId && templateId) {
          if (!emailjsInited) {
            emailjs.init({ publicKey: publicKey });
            emailjsInited = true;
          }
          emailjs.sendForm(serviceId, templateId, self).then(
            function () {
              alert("Thank you — your message has been sent.");
              self.reset();
            },
            function () {
              alert("Something went wrong. Please call or email us directly.");
            }
          );
          return;
        }
      }

      alert(
        "Thank you for reaching out! We will get back to you soon.\n\n(To send email from this form on the live site, add your EmailJS keys as data attributes on the form in contact.html.)"
      );
      self.reset();
    });
  }
})();
