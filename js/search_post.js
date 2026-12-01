export function createPost(data) {
  const posts = data.posts;
  let html = '';

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    // tags
    let tags = '';
    for (let j = 0; j < post.caption.tags.length; j++) {
      const tag = post.caption.tags[j];
      tags += `<a class="tag">&nbsp;&nbsp;${tag.tag}</a>`;

      // tag popup
      if (tag.popup) {
        tags += `
          <div class="tag-popup">
            <div class="popup-header">
              <div class="popup-avatar-container">
                <img src="${tag.popup.avatar}" alt="Profile">
              </div>
              <button class="popup-follow-btn">Follow</button>
            </div>
            <div class="popup-info">
              <p class="popup-name">${tag.popup.name}</p>
              <p class="popup-handle">${tag.popup.handle}</p>
              <p class="popup-bio">${tag.popup.bio}</p>
            </div>
          </div>
        `;
      }
    }

    // profile popup
    let profilePopup = '';
    if (post.profile.popup) {
      const p = post.profile.popup;
      profilePopup = `
        <div class="profile-popup">
          <div class="popup-top">
            <img src="${p.avatar}" alt="${p.alt}" class="popup-avatar">
            <button class="popup-follow">Follow</button>
          </div>
          <div class="popup-name">${p.name} ${p.pro ? `<span class="pro"></span>` : ''}</div>
          <div class="popup-handle">${p.handle}</div>
          <a href="#" class="popup-link">${p.link}</a>
        </div>
      `;
    }

    html += `
      <div class="block-post">

        <div class="${post.profile.popup ? 'acc-post-wrapper' : ''}">
          <div class="acc-post">
            <div class="logo-profile">
              <img src="${post.profile.avatar}" alt="${post.profile.alt}">
            </div>
            <div class="text-name">
              <div class="box-username">
                <div class="name">${post.profile.name}</div>
                ${post.profile.pro ? `<div class="pro"></div>` : ''}
              </div>
              <div class="box-name">${post.profile.handle}</div>
            </div>
          </div>
          ${profilePopup}
        </div>

        <div class="caption">
          ${post.caption.text} ${tags} ${post.caption.suffix ? post.caption.suffix : ''}
        </div>

        ${post.image ? `
        <div class="img-post">
          <img src="${post.image.src}" alt="${post.image.alt}">
        </div>` : ''}

        <div class="reaction">
          <div class="btn-like" onclick="toggleLike(this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="heart">
              <path d="m9.653 16.915-.005-.003-.019-.01a20.759 20.759 0 0 1-1.162-.682 22.045 22.045 0 0 1-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 0 1 8-2.828A4.5 4.5 0 0 1 18 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 0 1-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 0 1-.69.001l-.002-.001Z"></path>
            </svg>
            <span class="number-like">${post.reaction.likes}</span>
          </div>
          <div class="btn-reply">Reply</div>
          <div class="time">${post.reaction.time}</div>
        </div>

      </div>
    `;
  }

  return html;
}

export function toggleLike(btn) {
  const count = btn.querySelector('.number-like');
  const liked = btn.classList.toggle('liked');
  count.textContent = liked ? parseInt(count.textContent) + 1 : parseInt(count.textContent) - 1;
}