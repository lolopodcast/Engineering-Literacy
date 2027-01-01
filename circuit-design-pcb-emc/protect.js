"use strict";
// Friendly protection shared by the lesson and the animation.
// Readers can select, copy, print and save. Image, page-source and developer shortcuts show a notice instead.
(() => {
  // The published copy runs only on its own site. Local files stay open for review.
  const home = "https://lolopodcast.github.io/Engineering-Literacy/";
  const allowed = location.protocol === "file:" || ["lolopodcast.github.io","localhost","127.0.0.1"].includes(location.hostname);
  if (!allowed || window.top !== window.self) {
    document.addEventListener("DOMContentLoaded", () => {
      const note = document.createElement("p"), link = document.createElement("a");
      note.textContent = "請在原網站開啟這份教材。 / Please open this lesson on its original site. ";
      link.href = allowed ? location.href : home;
      link.target = "_top";
      link.textContent = "前往 / Open";
      note.append(link);
      document.body.replaceChildren(note);
    });
  }
  let box, timer;
  function notice() {
    if (!box) {
      box = document.createElement("div");
      box.setAttribute("role", "status");
      Object.assign(box.style, {position:"fixed",right:"20px",bottom:"20px",zIndex:"99",maxWidth:"calc(100vw - 40px)",
        padding:"12px 18px",borderRadius:"8px",background:"#72172d",color:"#fffbf4",font:'600 15px/1.45 "Segoe UI","Microsoft JhengHei",sans-serif',
        boxShadow:"0 6px 22px #0005"});
    }
    // An open dialog covers the page, so the notice has to sit inside it.
    (document.querySelector("dialog[open]") || document.body).append(box);
    box.hidden = false;
    box.textContent = document.documentElement.lang === "en"
      ? "Intellectual property of Prof. Shihmin Lo. You are welcome to select text, print or save for study."
      : "本教材為駱世民教授之智慧財產。歡迎選取文字、列印或存檔學習。";
    clearTimeout(timer);
    timer = setTimeout(() => { box.hidden = true; }, 2600);
  }
  function stop(event) { event.preventDefault(); notice(); }
  const field = target => target.closest?.("input,textarea,select");
  document.addEventListener("contextmenu", event => {
    if (field(event.target) || String(getSelection()).trim()) return;
    stop(event);
  });
  document.addEventListener("keydown", event => {
    const key = event.key.toLowerCase(), command = event.ctrlKey || event.metaKey;
    if (event.key === "F12" || (command && !event.shiftKey && !event.altKey && key === "u") ||
        (command && (event.shiftKey || event.altKey) && ["i","j","c","u"].includes(key))) stop(event);
  });
  document.addEventListener("dragstart", event => {
    if (event.target.closest?.("img,svg")) event.preventDefault();
  });
})();
