document.querySelectorAll(".wpdev-expandable details").forEach(el => {
  if (el.dataset.wpdevReady) return;
  el.dataset.wpdevReady = "true";
  const sync = () => { el.dataset.state = el.open ? "open" : "closed"; };
  el.addEventListener("toggle", sync);
  sync();
});
