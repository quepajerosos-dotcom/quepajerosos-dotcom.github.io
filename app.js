const VIDEO_ID = "J-ndAZBcJBk";
const START_AT = 831;
const playBtn = document.getElementById("play");
let player = null;
let playing = false;
let pending = false;
let cued = false;

function setUi(on) {
  playing = on;
  if (!playBtn) return;
  playBtn.textContent = on ? "❚❚" : "▶";
  playBtn.setAttribute("aria-label", on ? "Pausa" : "Reproducir");
  const row = document.getElementById("player-row");
  if (row) row.classList.toggle("is-on", on);
}

window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player("yt-bg", {
    videoId: VIDEO_ID,
    width: 1,
    height: 1,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      loop: 1,
      playlist: VIDEO_ID,
      start: START_AT,
    },
    events: {
      onReady: () => {
        player.seekTo(START_AT, true);
        cued = true;
        if (pending) player.playVideo();
      },
      onStateChange: (e) => setUi(e.data === 1),
    },
  });
};

if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(s);
}

if (playBtn) {
  playBtn.addEventListener("click", () => {
    if (!player || typeof player.playVideo !== "function") {
      pending = !pending;
      setUi(pending);
      return;
    }
    if (playing) player.pauseVideo();
    else {
      if (!cued) {
        player.seekTo(START_AT, true);
        cued = true;
      }
      player.playVideo();
    }
  });
}

const verBtn = document.getElementById("ver-servicios");
const planes = document.getElementById("planes");
function openPlanes() {
  if (!planes) return;
  planes.hidden = false;
  if (verBtn) verBtn.hidden = true;
}
if (verBtn) verBtn.addEventListener("click", openPlanes);
if (location.hash === "#servicios") openPlanes();
window.addEventListener("hashchange", () => {
  if (location.hash === "#servicios") openPlanes();
});

const menuBtn = document.getElementById("menu-btn");
const siteHeader = document.querySelector("body > header");
if (menuBtn && siteHeader) {
  menuBtn.addEventListener("click", () => siteHeader.classList.toggle("open"));
  siteHeader.querySelectorAll("nav a").forEach((a) => {
    a.addEventListener("click", () => siteHeader.classList.remove("open"));
  });
}
