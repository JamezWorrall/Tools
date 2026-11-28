(function () {
  const input = document.getElementById("input");
  const wpmSlider = document.getElementById("wpm");
  const wpmValue = document.getElementById("wpmValue");

  const el = {
    words: document.getElementById("words"),
    chars: document.getElementById("chars"),
    charsNoSpaces: document.getElementById("charsNoSpaces"),
    sentences: document.getElementById("sentences"),
    readTime: document.getElementById("readTime"),
  };

  function countWords(text) {
    const trimmed = text.trim();
    return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  }

  function countSentences(text) {
    const matches = text.match(/[^.!?]*[.!?]+/g);
    return matches ? matches.length : (text.trim() ? 1 : 0);
  }

  function formatReadTime(words, wpm) {
    if (words === 0) return "0 min";
    const minutes = words / wpm;
    if (minutes < 1) return "< 1 min";
    return Math.round(minutes) + " min";
  }

  function update() {
    const text = input.value;
    const wpm = Number(wpmSlider.value);
    wpmValue.textContent = wpm;

    const words = countWords(text);
    el.words.textContent = words.toLocaleString();
    el.chars.textContent = text.length.toLocaleString();
    el.charsNoSpaces.textContent = text.replace(/\s/g, "").length.toLocaleString();
    el.sentences.textContent = countSentences(text).toLocaleString();
    el.readTime.textContent = formatReadTime(words, wpm);
  }

  input.addEventListener("input", update);
  wpmSlider.addEventListener("input", update);
  update();
})();
