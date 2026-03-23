const poster = document.querySelector(".poster");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

requestAnimationFrame(() => {
  document.body.classList.add("ready");
});

if (poster && !reduceMotion.matches) {
  let shifted = false;

  const cycleState = () => {
    shifted = !shifted;
    poster.dataset.state = shifted ? "shifted" : "rest";
  };

  const intervalId = window.setInterval(cycleState, 2800);

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      window.clearInterval(intervalId);
      poster.dataset.state = "rest";
    }
  });
}
