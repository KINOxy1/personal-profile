const cfg = window.PROFILE;
const el = id => document.getElementById(id);
document.title = cfg.name;
el("gate-name").textContent = cfg.name;
el("name").textContent = cfg.name;
el("avatar").textContent = Array.from(cfg.name.trim())[0] || "P";
if (cfg.avatar) {
  const image = new Image();
  image.onload = () => {
    el("avatar").style.backgroundImage = "url(" + JSON.stringify(image.src) + ")";
    el("avatar").textContent = "";
  };
  image.src = cfg.avatar;
}
if (cfg.background) {
  const image = new Image();
  image.onload = () => {
    document.querySelector(".backdrop").style.backgroundImage = "url(" + JSON.stringify(image.src) + ")";
    document.querySelector(".backdrop").classList.add("custom");
  };
  image.src = cfg.background;
}
for (const item of cfg.links) {
  const link = document.createElement("a");
  link.className = "social";
  link.textContent = item.label;
  try {
    const url = new URL(item.url);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error();
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } catch { link.setAttribute("aria-disabled", "true"); }
  el("links").append(link);
}
if (cfg.quote) {
  el("quote").textContent = cfg.quote;
  el("author").textContent = cfg.author || "";
  el("quote-section").hidden = false;
}
const audio = el("audio");
async function play() {
  try { await audio.play(); } catch {}
  el("sound").textContent = audio.paused ? "Sound off" : "Sound on";
}
el("gate").addEventListener("click", () => {
  el("gate").hidden = true;
  el("profile").hidden = false;
  if (cfg.audio) {
    audio.src = cfg.audio;
    el("sound").hidden = false;
    play();
  }
});
el("sound").addEventListener("click", () => {
  if (audio.paused) play();
  else { audio.pause(); el("sound").textContent = "Sound off"; }
});
