const stages = document.querySelector(".stages");
const stageButtons = [...stages.querySelectorAll("button")];
const stageViews = stageButtons.map((button) => document.getElementById(button.getAttribute("aria-controls")));
const modeLabel = document.getElementById("reader-mode");

stages.hidden = false;
stages.addEventListener("click", (event) => {
  const selected = event.target.closest("button");
  if (!selected) return;

  stageButtons.forEach((button, index) => {
    const active = button === selected;
    button.setAttribute("aria-pressed", String(active));
    stageViews[index].hidden = !active;
  });
  modeLabel.textContent = selected.dataset.stage.toUpperCase();
});
