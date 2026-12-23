const initializePortfolioPage = async () => {
  const includes = Array.from(document.querySelectorAll("template[data-include]"));
  const scriptPaths = [
    "javascript/chatbot.js",
    "javascript/header.js",
    "javascript/footer.js",
    "javascript/cv.js",
    "javascript/populate.js",
    "javascript/scroll-animation.js",
    "javascript/about-slideshow.js",
  ];

  const loadInclude = async (include) => {
    const path = include.dataset.include;
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Could not load ${path}: ${response.status}`);
    }

    include.innerHTML = await response.text();
    include.replaceWith(include.content);
  };

  const loadScript = (path) =>
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = path;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Could not load ${path}`));
      document.body.appendChild(script);
    });

  try {
    await Promise.all(includes.map(loadInclude));
    for (const path of scriptPaths) {
      await loadScript(path);
    }
  } catch (error) {
    console.error("Portfolio page failed to initialize:", error);
    document.getElementById("page-load-error").hidden = false;
  }
};

initializePortfolioPage();
