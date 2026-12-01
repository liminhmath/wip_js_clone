export function createPosts(posts) {
  let html = "";

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    // Tags
    let tagsHtml = "";
    for (let j = 0; j < post.tags.length; j++) {
      tagsHtml += `<a class="tag" href="#">${post.tags[j]}</a> `;
    }

    //  Profile popup
    let profilePopupHtml = "";
    if (post.user.profile_popup) {
      profilePopupHtml = `
        <div class="profile-popup">
          <div class="popup-top">
            <img src="${post.user.profile_popup.avatar}" class="popup-avatar">
            <button class="popup-follow">Follow</button>
          </div>
          <div class="popup-name">
            ${post.user.profile_popup.name}
            ${post.user.pro ? `<span class="pro"></span>` : ""}
          </div>
          <div class="popup-handle">${post.user.profile_popup.handle}</div>
          <a href="#" class="popup-link">${post.user.profile_popup.link}</a>
        </div>`;
    }

    // Tag popup 
    let tagPopupHtml = "";
    if (post.tag_popup) {
      tagPopupHtml = `
        <div class="tag-popup">
          <div class="popup-header">
            <div class="popup-avatar"><img src="${post.tag_popup.avatar}"></div>
            <button class="popup-follow-btn">Follow</button>
          </div>
          <p class="popup-name">${post.tag_popup.name}</p>
          <p class="popup-handle">${post.tag_popup.handle}</p>
          <p class="popup-bio">${post.tag_popup.bio}</p>
        </div>`;
    }

    // Image
    let imageHtml = "";
    if (post.image) {
      imageHtml = `<div class="img-post"><img src="${post.image}"></div>`;
    }

    html += `
      <div class="block-post">

        <div class="acc-post-wrapper">
          <div class="acc-post">
            <div class="logo-profile">
              <img src="${post.user.avatar}" alt="${post.user.name}">
            </div>
            <div class="text-name">
              <div class="box-username">
                <div class="name">${post.user.name}</div>
                ${post.user.pro ? `<div class="pro"></div>` : ""}
              </div>
              <div class="box-name">${post.user.handle}</div>
            </div>
          </div>
          ${profilePopupHtml}
        </div>

        ${tagPopupHtml}

        <div class="caption">${post.caption} ${tagsHtml}</div>

        ${imageHtml}

        <div class="reaction">
          <div class="btn-like">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="heart">
              <path d="m9.653 16.915-.005-.003-.019-.01a20.759 20.759 0 0 1-1.162-.682 22.045 22.045 0 0 1-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 0 1 8-2.828A4.5 4.5 0 0 1 18 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 0 1-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 0 1-.69.001l-.002-.001Z"></path>
            </svg>
            <span class="number-like">${post.reaction.likes}</span>
          </div>
          ${post.reaction.reply ? `<div class="btn-reply">Reply</div>` : ""}
          <div class="time">${post.reaction.time}</div>
        </div>

      </div>`;
  }

  return html;
}

// Like buttons
export function LikeButtons() {
  document.querySelectorAll('.btn-like').forEach(btn => {
    let liked = false;
    let count = parseInt(btn.querySelector('.number-like').textContent) || 0;

    btn.addEventListener('click', () => {
      liked = !liked;
      count = liked ? count + 1 : count - 1;

      const heart = btn.querySelector('.heart');
      const numberLike = btn.querySelector('.number-like');

      numberLike.textContent = count;
      btn.classList.toggle('liked', liked);

      heart.classList.remove('pop');
      void heart.offsetWidth;
      heart.classList.add('pop');
    });
  });
}


//  Hover Tag popup 
export function TagPopups() {
  const allTags = document.querySelectorAll('.tag');
  let hideTimer;

  allTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);

      const parentPost = tag.closest('.block-post');
      const popup = parentPost ? parentPost.querySelector('.tag-popup') : null;

      if (popup) {
        const rect = tag.getBoundingClientRect();
        popup.style.display = 'block';

        const left = rect.left + rect.width / 2 - 140;
        const top = rect.bottom + window.scrollY + 8;

        popup.style.left = Math.max(8, left) + 'px';
        popup.style.top = top + 'px';

        popup.onmouseenter = () => clearTimeout(hideTimer);
        popup.onmouseleave = () => {
          popup.style.display = 'none';
        };
      }
    });

    tag.addEventListener('mouseleave', () => {
      const parentPost = tag.closest('.block-post');
      const popup = parentPost ? parentPost.querySelector('.tag-popup') : null;

      if (popup) {
        hideTimer = setTimeout(() => {
          popup.style.display = 'none';
        }, 200);
      }
    });
  });
}