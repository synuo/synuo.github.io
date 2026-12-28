// Render the LaTeX equations
renderMathInElement(document.body, {
  delimiters: [
    { left: '\\[', right: '\\]', display: true },
    { left: '\\(', right: '\\)', display: false },
  ],
});

// Copy the BibTeX entry
document.getElementById('copy-bibtex').addEventListener('click', () => {
  const label = document.getElementById('copy-label');
  const show = (text) => {
    label.textContent = text;
    setTimeout(() => { label.textContent = 'Copy'; }, 1600);
  };
  const code = document.getElementById('bibtex-code');
  if (!navigator.clipboard) return show('Select the text');
  navigator.clipboard.writeText(code.textContent).then(() => show('Copied'), () => show('Select the text'));
});
