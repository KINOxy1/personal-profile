const cfg = window.PROFILE;
const byId = id => document.getElementById(id);
const audio = byId("audio");
byId("name").textContent = cfg.name;
byId("bio").textContent = cfg.bio;
byId("status").textContent = cfg.status;
byId("avatar").textContent = Array.from(cfg.name.trim())[0] || "P";
if (cfg.avatar) {
  const img = new Image();
  img.onload = () => {
    byId("avatar").style.backgroundImage = 'url(' + JSON.stringify(img.src) + ')';
    byId("avatar").textContent = "";
  };
  img.src = cfg.avatar;
}
for (const item of cfg.links) {
  const el = document.createElement("a");
  el.className = "link";
  let valid = false;
  try {
    const url = new URL(item.url);
    valid = ["https:", "http:"].includes(url.protocol);
  } catch {}
  if (valid) {
    el.href = item.url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  } else {
    el.classList.add("pending");
    el.setAttribute("aria-disabled", "true");
    el.title = "Link coming soon";
  }
  const icon = document.createElement("b");
  icon.textContent = Array.from(item.label)[0] || "•";
  const label = document.createElement("span");
  label.textContent = item.label;
  const arrow = document.createElement("em");
  arrow.textContent = valid ? "↗" : "Soon";
  el.append(icon, label, arrow);
  byId("links").append(el);
}
function updateSound() {
  byId("sound").textContent = audio.paused ? "♪ Sound off" : "♪ Sound on";
}
async function playSound() {
  try { await audio.play(); } catch {}
  updateSound();
}
byId("enter").addEventListener("click", () => {
  byId("entry").hidden = true;
  byId("profile").hidden = false;
  byId("name").tabIndex = -1;
  byId("name").focus({ preventScroll: true });
  if (cfg.audio) {
    audio.src = cfg.audio;
    byId("sound").hidden = false;
    playSound();
  }
});
byId("sound").addEventListener("click", () => {
  if (audio.paused) playSound();
  else { audio.pause(); updateSound(); }
});
audio.addEventListener("error", () => {
  byId("sound").textContent = "♪ Audio unavailable";
});
const canvas = byId("stars");
const ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let stars = [], width = 0, height = 0, frame = 0;
function resizeStars() {
  width = innerWidth; height = innerHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({length: Math.min(160, Math.floor(width * height / 8500))}, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: .4 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(t) {
  ctx.clearRect(0, 0, width, height);
  for (const s of stars) {
    const alpha = .28 + .24 * Math.sin((reduced.matches ? 0 : t * .001) + s.phase);
    ctx.fillStyle = "rgba(207,198,255," + alpha + ")";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  }
  frame = requestAnimationFrame(drawStars);
}
resizeStars();
addEventListener("resize", resizeStars);
requestAnimationFrame(drawStars);
