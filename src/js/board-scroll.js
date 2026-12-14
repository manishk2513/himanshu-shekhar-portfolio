(function () {
"use strict";

/* Case-study board frames are tall internal scroll areas (sometimes 30,000px of
   board). While the board still has room, the wheel belongs to the frame. The
   moment the frame runs out at the top or the bottom, the same wheel has to keep
   moving the page instead of stopping dead.

   The listener sits on the document in the capture phase and decides from the
   pointer position, not from the event target. That way it also covers wheels
   that land on the frame's native scrollbar (which do not bubble through the
   element) and wheels over the board image itself. Only the two edge cases are
   intercepted; everything else is left to the browser. */

const frames = Array.from(document.querySelectorAll(".case-study-board__images"));
if (!frames.length) return;

const frameUnder = (x, y) =>
  frames.find((frame) => {
    const rect = frame.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }) || null;

document.addEventListener(
  "wheel",
  (event) => {
    if (event.ctrlKey) return; // pinch-zoom / ctrl+wheel: leave it alone
    const frame = frameUnder(event.clientX, event.clientY);
    if (!frame) return;

    const max = frame.scrollHeight - frame.clientHeight;
    if (max <= 0) return; // nothing to scroll inside: let the page have it

    /* Some browsers report the delta in lines or pages rather than pixels. */
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    const delta = event.deltaY * unit;
    const atTop = frame.scrollTop <= 0.5;
    const atBottom = frame.scrollTop >= max - 1.5;

    if ((delta < 0 && atTop) || (delta > 0 && atBottom)) {
      /* Hand the wheel to the page and cancel the native one so the scroll
         continues at the same speed instead of doubling up. */
      event.preventDefault();
      window.scrollBy(0, delta);
    }
  },
  { capture: true, passive: false }
);

})();
