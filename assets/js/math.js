// Renders $...$ and $$...$$ on note pages with the vendored KaTeX.
document.addEventListener("DOMContentLoaded", function () {
  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    macros: {
      "\\R": "\\mathbf{R}",
      "\\Cn": "\\mathbf{C}",
      "\\Cm": "\\mathcal{C}",
      "\\Ob": "\\mathcal{O}",
      "\\col": "\\operatorname{col}",
      "\\rank": "\\operatorname{rank}",
      "\\Span": "\\operatorname{span}",
      "\\diag": "\\operatorname{diag}",
      "\\adj": "\\operatorname{adj}",
      "\\range": "\\operatorname{range}",
      "\\dom": "\\operatorname{\\mathbf{dom}}",
      // anti-diagonal dots (KaTeX has no \\iddots)
      "\\iddots": "\\mathinner{\\kern1mu\\raisebox{0.1em}{.}\\kern2mu\\raisebox{0.45em}{.}\\kern2mu\\raisebox{0.8em}{.}\\kern1mu}"
    },
    throwOnError: false
  });
});
