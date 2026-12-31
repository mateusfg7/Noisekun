/**
 * Plays a sound icon's animation once. The animations live next to the icons, in
 * icons.module.css, and follow the attribute set here.
 *
 * It always runs to the end, even if the pointer leaves: a plain `:hover`
 * would snap the icon back halfway through.
 */
export async function playIcon(tile: HTMLElement) {
  if ("playing" in tile.dataset) {
    return;
  }

  tile.dataset.playing = "";

  const animations =
    tile.querySelector("svg")?.getAnimations({ subtree: true }) ?? [];

  await Promise.allSettled(
    animations.map(async (animation) => await animation.finished)
  );

  delete tile.dataset.playing;
}
