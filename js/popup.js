// popup.js

export function createPopup(data) {
  const { logo, title, buttons, members, features } = data.popup;

  // Member user
  let avatarsHtml = "";
  for (let i = 0; i < members.avatars.length; i++) {
    const avatar = members.avatars[i];
    avatarsHtml += `<img class="img-profile" src="${avatar.src}" alt="${avatar.alt}">`;
  }

  // Features
  let featuresHtml = "";
  for (let i = 0; i < features.length; i++) {
    const feature = features[i];
    featuresHtml += `
      <div class="box-textpopup ${feature.class}">
        <div class="title-top">
          <span>${feature.title}</span>
        </div>
        <div class="title-bottom">
          <p>${feature.description}</p>
        </div>
      </div>`;
  }

  return `
    <div class="bg-popup">
      <div class="popup-wrapper">

        <div class="btn-close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z">
            </path>
          </svg>
        </div>

        <div class="logo-popup">
          <img class="img-logo" src="${logo.image}" alt="wiplogo">
          <span class="name-logo">${logo.name}</span>
        </div>

        <div class="title">
          <h1 class="title-top">${title.top}</h1>
          <h2 class="title-bottom">${title.bottom}</h2>
        </div>

        <div class="btn-group">
          <span class="btn-join">${buttons.join}</span>
          <span class="btn-login">${buttons.login}</span>
        </div>

        <div class="user">
          <p class="member-join">${members.label}</p>
          ${avatarsHtml}
        </div>

        <div class="grid-box">
          ${featuresHtml}
        </div>

      </div>
    </div>`;
}

// Init popup
export function initPopup() {
  const bgPopup = document.querySelector('.bg-popup');
  const btnClose = document.querySelector('.btn-close');

  function showPopup() {
    if (bgPopup) bgPopup.style.display = "block";
  }

  function hidePopup() {
    if (bgPopup) bgPopup.style.display = "none";
  }

  showPopup();

  if (btnClose) {
    btnClose.addEventListener('click', hidePopup);
  }

  document.addEventListener('click', (e) => {
    if (
      bgPopup &&
      bgPopup.style.display === "block" &&
      !e.target.closest('.popup-wrapper')
    ) {
      hidePopup();
    }
  });
}