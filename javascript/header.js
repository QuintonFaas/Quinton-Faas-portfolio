      window.addEventListener("scroll", () => {
        const header = document.getElementById("header");
        if (window.scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      });

      const themePicker = document.getElementById("theme-picker");
      const themePickerToggle = document.getElementById("theme-picker-toggle");
      const themeOptions = Array.from(
        themePicker.querySelectorAll("[data-theme-choice]")
      );
      const availableThemes = new Set(
        themeOptions.map((option) => option.dataset.themeChoice)
      );
      let pointerIsHovering = false;

      const setThemePickerOpen = (isOpen) => {
        themePicker.classList.toggle("is-open", isOpen);
        themePickerToggle.setAttribute("aria-expanded", String(isOpen));
      };

      const applyTheme = (theme) => {
        document.body.dataset.theme = theme;
        document.body.classList.toggle(
          "dark-mode",
          theme === "black" || theme === "purple"
        );
        themeOptions.forEach((option) => {
          option.setAttribute(
            "aria-pressed",
            String(option.dataset.themeChoice === theme)
          );
        });
        localStorage.setItem("portfolio-theme", theme);
      };

      const savedTheme = localStorage.getItem("portfolio-theme");
      const restoredTheme =
        savedTheme === "dark"
          ? "purple"
          : availableThemes.has(savedTheme)
            ? savedTheme
            : "black";
      applyTheme(restoredTheme);

      themePicker.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "touch") {
          pointerIsHovering = true;
          setThemePickerOpen(true);
        }
      });

      themePicker.addEventListener("pointerleave", (event) => {
        const hasKeyboardFocus =
          themePicker.contains(document.activeElement) &&
          document.activeElement.matches(":focus-visible");
        if (event.pointerType !== "touch") pointerIsHovering = false;
        if (event.pointerType !== "touch" && !hasKeyboardFocus) {
          setThemePickerOpen(false);
        }
      });

      themePicker.addEventListener("focusin", (event) => {
        if (event.target.matches(":focus-visible")) {
          setThemePickerOpen(true);
        }
      });

      themePicker.addEventListener("focusout", (event) => {
        if (
          !themePicker.contains(event.relatedTarget) &&
          !pointerIsHovering
        ) {
          setThemePickerOpen(false);
        }
      });

      themePickerToggle.addEventListener("click", (event) => {
        if (pointerIsHovering || event.detail === 0) {
          setThemePickerOpen(true);
        } else {
          setThemePickerOpen(!themePicker.classList.contains("is-open"));
        }
      });

      themeOptions.forEach((option) => {
        option.addEventListener("click", (event) => {
          applyTheme(option.dataset.themeChoice);
          const pointerIsOverPicker =
            pointerIsHovering ||
            (window.matchMedia("(hover: hover)").matches &&
              themePicker.matches(":hover"));
          if (event.detail > 0 && !pointerIsOverPicker) {
            setThemePickerOpen(false);
            option.blur();
          } else {
            setThemePickerOpen(true);
          }
        });
      });

      document.addEventListener("pointerdown", (event) => {
        if (!themePicker.contains(event.target)) {
          setThemePickerOpen(false);
          if (themePicker.contains(document.activeElement)) {
            document.activeElement.blur();
          }
        }
      });

