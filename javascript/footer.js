      document.getElementById("current-year").textContent =
        new Date().getFullYear();

      const mobileMenuBtn = document.getElementById("mobile-menu-btn");
      const navLinks = document.getElementById("nav-links");
      const header = mobileMenuBtn.closest("header");

      mobileMenuBtn.addEventListener("click", () => {
        const menuOpen = navLinks.classList.toggle("active");
        header.classList.toggle("menu-open", menuOpen);
        mobileMenuBtn.setAttribute("aria-expanded", String(menuOpen));
        mobileMenuBtn.setAttribute(
          "aria-label",
          menuOpen ? "Close navigation menu" : "Open navigation menu"
        );
        mobileMenuBtn.innerHTML = menuOpen
          ? '<i class="fas fa-times"></i>'
          : '<i class="fas fa-bars"></i>';

        if (!menuOpen) mobileMenuBtn.blur();
      });