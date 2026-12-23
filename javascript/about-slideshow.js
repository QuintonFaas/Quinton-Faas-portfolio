const aboutSlideshow = document.querySelector("[data-about-slideshow]");

if (aboutSlideshow) {
  const slides = Array.from(aboutSlideshow.querySelectorAll(".about-slide"));
  const paginationButtons = Array.from(
    aboutSlideshow.querySelectorAll("[data-slide-to]"),
  );
  const previousButton = aboutSlideshow.querySelector("[data-slide-previous]");
  const nextButton = aboutSlideshow.querySelector("[data-slide-next]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let autoplayTimer;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      paginationButtons[slideIndex].classList.toggle("is-active", isActive);
      paginationButtons[slideIndex].setAttribute("aria-pressed", String(isActive));
    });
  };

  const stopAutoplay = () => {
    window.clearInterval(autoplayTimer);
    autoplayTimer = undefined;
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (
      reducedMotion.matches ||
      document.hidden ||
      aboutSlideshow.matches(":hover") ||
      aboutSlideshow.contains(document.activeElement)
    ) {
      return;
    }

    autoplayTimer = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 5000);
  };

  previousButton.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    startAutoplay();
  });

  nextButton.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    startAutoplay();
  });

  paginationButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      showSlide(index);
      startAutoplay();
    });
  });

  aboutSlideshow.addEventListener("mouseenter", stopAutoplay);
  aboutSlideshow.addEventListener("mouseleave", startAutoplay);
  aboutSlideshow.addEventListener("focusin", stopAutoplay);
  aboutSlideshow.addEventListener("focusout", (event) => {
    if (!aboutSlideshow.contains(event.relatedTarget)) {
      startAutoplay();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  startAutoplay();
}
