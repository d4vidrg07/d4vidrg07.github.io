// Lets the visitor remove steps from the map and says if a path is left.
const lines = [...document.querySelectorAll(".line")];
const buttons = [...document.querySelectorAll(".hop button")];
const status = document.getElementById("status");
const reset = document.getElementById("reset");
const FEWEST = 2; // the minimum cut of this example

function update() {
  const open = lines.filter((line) => !line.querySelector(".cut"));
  for (const line of lines) line.classList.toggle("closed", !open.includes(line));
  const removed = document.querySelectorAll(".cut").length;

  if (open.length === 2) status.textContent = "Carol can get there in two ways: through Bob or through ci-deploy.";
  else if (open.length === 1) status.textContent = `She still can, through ${open[0].dataset.line}.`;
  else if (removed === FEWEST) status.textContent = "Not any more. You removed two steps, the minimum.";
  else status.textContent = `Not any more. You removed ${removed} steps, but two are enough.`;
  reset.hidden = removed === 0;
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const cut = button.parentElement.classList.toggle("cut");
    button.setAttribute("aria-pressed", String(cut));
    update();
  });
}

reset.addEventListener("click", () => {
  for (const button of buttons) {
    button.parentElement.classList.remove("cut");
    button.setAttribute("aria-pressed", "false");
  }
  update();
  buttons[0].focus();
});
