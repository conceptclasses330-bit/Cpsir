// अपनी असली कक्षा/वीडियो/नोट्स के लिंक नीचे CONFIG में डालें।
const CONFIG = {
  youtubeChannel: "https://youtube.com/@conceptclasseskohra",
  liveClass: "https://www.youtube.com/@conceptclasseskohra/streams",
  resources: {
    "9": {
      "Maths": { video: "#", notes: "#", test: "#" },
      "Science": { video: "#", notes: "#", test: "#" },
      "Social Science": { video: "#", notes: "#", test: "#" },
      "Hindi": { video: "#", notes: "#", test: "#" },
      "English": { video: "#", notes: "#", test: "#" }
    },
    "10": {
      "Maths": {
  video: "https://youtube.com/playlist?list=PLXVeL3ECUq3A&si=X_fnR7qG6q_kY7su",
  notes: "#",
  test: "#"
},
      "Science": { video: "#", notes: "#", test: "#" },
      "Social Science": { video: "#", notes: "#", test: "#" },
      "Hindi": { video: "#", notes: "#", test: "#" },
      "English": { video: "#", notes: "#", test: "#" }
    }
  }
};

let selectedClass = "10";
const subjects = document.getElementById("subjects");
const detail = document.getElementById("subjectDetail");
document.getElementById("youtubeLink").href = CONFIG.youtubeChannel;
document.getElementById("liveLink").href = CONFIG.liveClass;

document.querySelectorAll("[data-class]").forEach(btn => btn.addEventListener("click", () => {
  selectedClass = btn.dataset.class;
  document.getElementById("classTitle").textContent = `Class ${selectedClass}`;
  subjects.hidden = false;
  detail.hidden = true;
  subjects.scrollIntoView({behavior:"smooth"});
}));

document.getElementById("backBtn").addEventListener("click", () => {
  subjects.hidden = true;
  detail.hidden = true;
  document.getElementById("classes").scrollIntoView({behavior:"smooth"});
});

document.querySelectorAll("[data-subject]").forEach(btn => btn.addEventListener("click", () => {
  const subject = btn.dataset.subject;
  const links = CONFIG.resources[selectedClass][subject];
  document.getElementById("detailTitle").textContent = `${subject} • Class ${selectedClass}`;
  document.getElementById("videoLink").href = links.video;
  document.getElementById("notesLink").href = links.notes;
  document.getElementById("testLink").href = links.test;
  detail.hidden = false;
  detail.scrollIntoView({behavior:"smooth",block:"nearest"});
}));

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); deferredPrompt = event; installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt(); await deferredPrompt.userChoice;
  deferredPrompt = null; installBtn.hidden = true;
});
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
