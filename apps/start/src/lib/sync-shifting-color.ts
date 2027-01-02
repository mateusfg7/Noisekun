const ANIMATION_NAME = "background-change";
const POPUPS = "[data-base-ui-portal], [data-sonner-toaster]";

const isShiftingColor = (animation: Animation) =>
  animation instanceof CSSAnimation &&
  animation.animationName === ANIMATION_NAME;

const isColorTransition = (animation: Animation) =>
  animation instanceof CSSTransition &&
  animation.transitionProperty.includes("color");

function syncPopups() {
  const popups = document.querySelectorAll(POPUPS);

  if (!popups.length) {
    return;
  }

  const page = document.body.getAnimations().find(isShiftingColor);

  for (const popup of popups) {
    const color = popup.getAnimations().find(isShiftingColor);

    if (page && color && color.startTime !== page.startTime) {
      color.startTime = page.startTime;

      // Popups have transitions of their own, which would ease into the jump.
      for (const animation of popup.getAnimations({ subtree: true })) {
        if (isColorTransition(animation)) {
          animation.finish();
        }
      }
    }
  }
}

/**
 * Keeps popups on the same color as the page in the transition theme. A popup
 * starts the color animation when it opens, so this moves it to where the page
 * already is.
 *
 * @returns A function that stops the syncing.
 */
export function syncShiftingColor() {
  // Observers run before the next paint, so the starting color never shows.
  const observer = new MutationObserver(syncPopups);
  observer.observe(document.body, { childList: true });
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });

  // Toasts aren't added straight to the body, and a popup can be there first.
  document.addEventListener("animationstart", syncPopups);
  syncPopups();

  return () => {
    observer.disconnect();
    document.removeEventListener("animationstart", syncPopups);
  };
}
