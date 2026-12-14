const videos = Array.from(document.querySelectorAll("main video"));

for (const video of videos) {
  video.addEventListener("play", () => {
    for (const other of videos) {
      if (other !== video && !other.paused) other.pause();
    }
  });

  function showMediaNote() {
    if (video.hidden) return;
    const note = document.createElement("p");
    note.className = "media-note";
    note.textContent = video.dataset.pending || "This recording could not load.";
    video.after(note);
    video.hidden = true;
  }

  video.addEventListener("error", showMediaNote);
  if (video.error) showMediaNote();
}
