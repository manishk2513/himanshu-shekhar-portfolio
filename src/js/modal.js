(function () {
"use strict";
const dialog = document.createElement("dialog");

dialog.className = "media-modal";
dialog.innerHTML = `
  <div class="media-modal__frame">
    <button class="media-modal__close" type="button" aria-label="Close media viewer">×</button>
    <div class="media-modal__content"></div>
  </div>
`;

document.body.append(dialog);

const content = dialog.querySelector(".media-modal__content");
const closeButton = dialog.querySelector(".media-modal__close");

const closeModal = () => {
  if (dialog.open) dialog.close();
  content.replaceChildren();
};

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-modal-trigger]");
  if (!trigger) return;
  const imageSource = trigger.dataset.modalImage;
  const videoSource = trigger.dataset.modalVideo;
  const title = trigger.dataset.modalTitle || "Media viewer";

  if (!imageSource && !videoSource) return;

  if (imageSource) {
    const wrapper = document.createElement("div");
    wrapper.className = "media-modal__inner";

    const zoom = document.createElement("div");
    zoom.className = "media-modal__zoom";

    const image = new Image();
    image.src = imageSource;
    image.alt = trigger.dataset.modalAlt || title;
    image.className = "media-modal__image";

    const caption = document.createElement("p");
    caption.className = "media-modal__caption";
    caption.textContent = `${title} · click the image to zoom`;

    zoom.addEventListener("click", () => {
      const zoomed = zoom.classList.toggle("is-zoomed");
      caption.textContent = zoomed
        ? `${title} · click the image to fit to screen`
        : `${title} · click the image to zoom`;
    });

    zoom.append(image);
    wrapper.append(zoom, caption);
    content.replaceChildren(wrapper);
  }

  if (videoSource) {
    const video = document.createElement("iframe");
    video.src = videoSource;
    video.title = title;
    video.allow = "autoplay; fullscreen; picture-in-picture";
    video.allowFullscreen = true;
    content.replaceChildren(video);
  }

  dialog.showModal();
  closeButton.focus();
});

closeButton.addEventListener("click", closeModal);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeModal();
});
dialog.addEventListener("close", () => content.replaceChildren());

})();
