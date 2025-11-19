const textInput = document.getElementById("textInput");
const wordCountEl = document.getElementById("wordCount");
const charCountEl = document.getElementById("charCount");
const sentenceCountEl = document.getElementById("sentenceCount");
const questionCountEl = document.getElementById("questionCount");
const exclaimCountEl = document.getElementById("exclaimCount");
const readTimeEl = document.getElementById("readTime");
const previewTextEl = document.getElementById("previewText");
const themeToggle = document.getElementById("themeToggle");

// LIVE UPDATE
textInput.addEventListener("input", updateSummary);

function getText() {
  return textInput.value;
}

function setText(val) {
  textInput.value = val;
  updateSummary();
}

function toUppercase() {
  setText(getText().toUpperCase());
}

function toLowercase() {
  setText(getText().toLowerCase());
}

function toSentenceCase() {
  const text = getText().toLowerCase();
  const sentences = text
    .split(/([.!?]\s*)/g)
    .map((part) => {
      if (!part) return "";
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");
  setText(sentences);
}

function reverseText() {
  setText(getText().split("").reverse().join(""));
}

function removeSpaces() {
  const text = getText().replace(/\s+/g, " ").trim();
  setText(text);
}

function encodeBase64() {
  const encoded = btoa(unescape(encodeURIComponent(getText())));
  setText(encoded);
}

function extractNumbers() {
  const matches = getText().match(/\d+(\.\d+)?/g);
  setText(matches ? matches.join(", ") : "");
}

function extractLinks() {
  const matches = getText().match(
    /(https?:\/\/[^\s]+)|(www\.[^\s]+)/gi
  );
  setText(matches ? matches.join("\n") : "");
}

function copyText() {
  navigator.clipboard.writeText(getText());
}

function clearText() {
  setText("");
}

function updateSummary() {
  const text = getText();

  const words = text.trim()
    ? text.trim().split(/\s+/).filter(Boolean)
    : [];
  const chars = text.length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const questions = (text.match(/\?/g) || []).length;
  const exclaims = (text.match(/!/g) || []).length;
  const readTime = words.length / 200; // 200 wpm

  wordCountEl.textContent = words.length;
  charCountEl.textContent = chars;
  sentenceCountEl.textContent = sentences.length;
  questionCountEl.textContent = questions;
  exclaimCountEl.textContent = exclaims;
  readTimeEl.textContent = readTime.toFixed(2);

  if (text.trim()) {
    previewTextEl.textContent = text;
    previewTextEl.classList.remove("preview-empty");
  } else {
    previewTextEl.textContent = "Nothing to preview yet...";
    previewTextEl.classList.add("preview-empty");
  }
}

// THEME TOGGLE
themeToggle.addEventListener("change", (e) => {
  const dark = e.target.checked;
  document.body.classList.toggle("dark", dark);
});

// initialize
updateSummary();
