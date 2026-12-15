const PROTECTED_MEDIA_SELECTOR = 'img, video, picture, canvas, svg image';

function isProtectedMedia(target) {
  if (typeof Element === 'undefined' || !(target instanceof Element)) return false;
  return Boolean(target.closest(PROTECTED_MEDIA_SELECTOR));
}

/**
 * Discourages casual saving of the project's renders, plans and films (right-click "Save image",
 * drag-to-desktop, iOS long-press callout) without getting in the visitor's way.
 *
 * Text stays selectable and copyable on purpose: visitors need to copy the phone number,
 * address, RERA number and email, and blocking selection/copy everywhere is an accessibility
 * and usability problem (it also breaks assistive tools and translation extensions).
 */
export function initContentProtection() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const onContextMenu = (event) => {
    if (isProtectedMedia(event.target)) event.preventDefault();
  };

  const onDragStart = (event) => {
    if (isProtectedMedia(event.target)) event.preventDefault();
  };

  document.addEventListener('contextmenu', onContextMenu, true);
  document.addEventListener('dragstart', onDragStart, true);

  return () => {
    document.removeEventListener('contextmenu', onContextMenu, true);
    document.removeEventListener('dragstart', onDragStart, true);
  };
}
