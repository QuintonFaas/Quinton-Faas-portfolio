      document.getElementById("current-year").textContent =
        new Date().getFullYear();

      const mobileMenuBtn = document.getElementById("mobile-menu-btn");
      const mobileMenuCloseBtn = document.getElementById("mobile-menu-close-btn");
      const navLinks = document.getElementById("nav-links");
      const header = mobileMenuBtn.closest("header");

      const setMenuOpen = (menuOpen) => {
        navLinks.classList.toggle("active", menuOpen);
        header.classList.toggle("menu-open", menuOpen);
        mobileMenuBtn.setAttribute("aria-expanded", String(menuOpen));
        mobileMenuBtn.setAttribute(
          "aria-label",
          menuOpen ? "Collapse navigation" : "Expand navigation"
        );
      };

      mobileMenuBtn.addEventListener("click", () => {
        const menuOpen = !navLinks.classList.contains("active");
        setMenuOpen(menuOpen);
        if (!menuOpen) mobileMenuBtn.blur();
      });

      mobileMenuCloseBtn.addEventListener("click", () => {
        setMenuOpen(false);
        if (window.matchMedia("(min-width: 769px)").matches) {
          header.classList.add("menu-dismissed");
        }
        mobileMenuCloseBtn.blur();
        mobileMenuBtn.blur();
      });

      header.addEventListener("mouseleave", () =>
        header.classList.remove("menu-dismissed")
      );