(() => {
    const preferenceKey = "portfolio-theme";
    const root = document.documentElement;
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const storedTheme = window.localStorage.getItem(preferenceKey);
    let userSelectedTheme =
        storedTheme === "light" || storedTheme === "dark" ? storedTheme : null;

    const applyTheme = (theme) => {
        root.dataset.theme = theme;
    };

    const updateToggle = (toggle) => {
        const isDark = root.dataset.theme === "dark";
        const label = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro";

        toggle.setAttribute("aria-label", label);
        toggle.setAttribute("title", label);
        toggle.innerHTML = isDark
            ? '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>'
            : '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>';
    };

    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) {
        return;
    }

    applyTheme(userSelectedTheme ?? (colorScheme.matches ? "dark" : "light"));
    updateToggle(toggle);

    toggle.addEventListener("click", () => {
        userSelectedTheme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(userSelectedTheme);
        updateToggle(toggle);
        window.localStorage.setItem(preferenceKey, userSelectedTheme);
    });

    colorScheme.addEventListener("change", (event) => {
        if (userSelectedTheme === null) {
            applyTheme(event.matches ? "dark" : "light");
            updateToggle(toggle);
        }
    });

    window.addEventListener("storage", (event) => {
        if (event.key !== preferenceKey && event.key !== null) {
            return;
        }

        userSelectedTheme =
            event.newValue === "light" || event.newValue === "dark"
                ? event.newValue
                : null;
        applyTheme(userSelectedTheme ?? (colorScheme.matches ? "dark" : "light"));
        updateToggle(toggle);
    });
})();
