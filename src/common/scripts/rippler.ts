// The layers behind a page's content. Clicks that land directly on one of these ripple;
// clicks on content (text, buttons, lists) don't.
const BACKGROUND_SELECTOR = "html, body, main, .container";

export function createRippler(event: { clientX: number; clientY: number }) {
  const ripple = document.createElement("div");
  ripple.addEventListener("animationend", () => {
    ripple.remove();
  });
  ripple.classList.add("ripple");

  document.querySelector("body").appendChild(ripple);
  ripple.style.top = `${event.clientY - ripple.clientHeight / 2}px`;
  ripple.style.left = `${event.clientX - ripple.clientWidth / 2}px`;
};

export function rippleCenter(elem: Element) {
  const rect = elem.getBoundingClientRect();
  createRippler({
    clientX: rect.x+rect.width/2,
    clientY: rect.y+rect.height/2,
  })
}

export function globalRippler() {
  document.addEventListener("click", (event) => {
    if ((event.target as Element).matches?.(BACKGROUND_SELECTOR)) createRippler(event);
  });
}
