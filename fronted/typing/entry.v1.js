/* WordDrop — ilovada "Tez yozish" kirish tugmasi. Faqat sichqoncha va katta ekranli
   qurilmalarda (kompyuter, noutbuk) ko'rinadi; telefonda hech narsa qo'shilmaydi. */
(function () {
  "use strict";
  if (window.__wdTypingEntry) return;
  window.__wdTypingEntry = true;
  var mq = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)");
  if (!mq || !mq.matches) return;
  var css =
    ".wd-type-entry{position:fixed;left:22px;bottom:22px;z-index:900;display:flex;align-items:center;gap:10px;" +
    "padding:10px 16px 10px 12px;border-radius:999px;background:#fff;color:#17202b;text-decoration:none;" +
    "font:700 14px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
    "box-shadow:0 2px 6px rgba(23,32,43,.08),0 12px 30px rgba(23,32,43,.12);transition:transform .2s,box-shadow .2s}" +
    ".wd-type-entry:hover{transform:translateY(-2px);box-shadow:0 4px 10px rgba(23,32,43,.1),0 18px 40px rgba(23,32,43,.16)}" +
    ".wd-type-entry svg{flex-shrink:0}.wd-type-entry small{font-weight:600;color:#7a8594;margin-left:2px}" +
    "@media (max-width:899px){.wd-type-entry{display:none}}";
  function mount() {
    if (document.querySelector(".wd-type-entry")) return;
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var a = document.createElement("a");
    a.className = "wd-type-entry";
    a.href = "typing.html";
    a.title = "Ingliz tilida tez yozish mashqi";
    a.innerHTML =
      '<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect x="4" y="16" width="56" height="34" rx="7" fill="#2a63c8"/>' +
      '<rect x="4" y="16" width="56" height="34" rx="7" fill="url(#wdTe)" opacity=".35"/>' +
      '<defs><linearGradient id="wdTe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<g fill="#eaf3ff"><rect x="10" y="22" width="6" height="6" rx="1.5"/><rect x="19" y="22" width="6" height="6" rx="1.5"/><rect x="28" y="22" width="6" height="6" rx="1.5"/>' +
      '<rect x="37" y="22" width="6" height="6" rx="1.5"/><rect x="46" y="22" width="8" height="6" rx="1.5"/><rect x="10" y="31" width="8" height="6" rx="1.5"/>' +
      '<rect x="21" y="31" width="6" height="6" rx="1.5"/><rect x="30" y="31" width="6" height="6" rx="1.5"/><rect x="39" y="31" width="15" height="6" rx="1.5"/>' +
      '<rect x="18" y="40" width="28" height="5" rx="1.5"/></g></svg>' +
      "<span>Tez yozish <small>beta</small></span>";
    document.body.appendChild(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
