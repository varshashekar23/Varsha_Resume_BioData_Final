$(document).ready(function () {
  // jQuery: responsive navigation menu
  $(".menu-toggle").on("click", function () {
    $(".nav-links").stop(true, true).slideToggle(180).toggleClass("open");
  });

  // JavaScript: update the copyright year automatically
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // JavaScript + jQuery: print the current resume or bio-data page
  $("#printResume, #printBio").on("click", function () {
    window.print();
  });

  // jQuery: smooth scrolling for in-page links
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 75 }, 500);
    }
  });

  // jQuery: subtle entrance effect for content cards
  $(".info-card").each(function (index) {
    $(this).css({ opacity: 0, position: "relative", top: "10px" })
      .delay(index * 120).animate({ opacity: 1, top: 0 }, 450);
  });


  // Subtle cursor-following ambient glow (desktop only).
  if (window.matchMedia("(pointer:fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glow = document.createElement("div");
    glow.className = "pointer-glow";
    document.body.appendChild(glow);
    let pointerFrame = null;
    document.addEventListener("pointermove", function (event) {
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(function () {
        glow.style.left = event.clientX + "px";
        glow.style.top = event.clientY + "px";
        document.body.classList.add("pointer-active");
        document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
        document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
      });
    });
    document.addEventListener("pointerleave", function () {
      document.body.classList.remove("pointer-active");
    });
  }

  // Reveal sections as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    ".intro-grid, .explore-section, .resume-section, .bio-card, .resume-top, .page-heading"
  );
  revealTargets.forEach((element) => element.classList.add("reveal-on-scroll"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  // Gentle 3D tilt on cards, following the cursor without affecting touch devices.
  if (window.matchMedia("(pointer:fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $(".info-card, .bio-card").on("pointermove", function (event) {
      const rect = this.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;
      this.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }).on("pointerleave", function () {
      this.style.transform = "";
    });
  }

  // Small magnetic response for primary buttons.
  if (window.matchMedia("(pointer:fine)").matches) {
    $(".btn").on("pointermove", function (event) {
      const rect = this.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * 0.055;
      const dy = (event.clientY - rect.top - rect.height / 2) * 0.055;
      this.style.transform = `translate(${dx}px, ${dy}px)`;
    }).on("pointerleave", function () {
      this.style.transform = "";
    });
  }

});
