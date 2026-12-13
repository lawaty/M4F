(function () {
  "use strict";

  function renderMermaid() {
    if (!window.mermaid) return;

    document.querySelectorAll("pre code.language-mermaid").forEach(function (code) {
      var pre = code.parentElement;
      if (!pre || pre.closest(".mermaid")) return;
      var diagram = document.createElement("div");
      diagram.className = "mermaid";
      diagram.textContent = code.textContent || "";
      pre.replaceWith(diagram);
    });

    var scheme = document.body.getAttribute("data-md-color-scheme");
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: scheme === "slate" ? "dark" : "default"
    });

    window.mermaid.run({ querySelector: ".mermaid" })
      .then(function () {
        if (window.DiagramZoom) window.DiagramZoom.enhanceAll();
      })
      .catch(function (error) {
        console.error("M4F documentation diagram rendering failed.", error);
      });
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(renderMermaid);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderMermaid);
  } else {
    renderMermaid();
  }
})();
