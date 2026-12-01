export function createPost(posts) {
  let html = "";

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    // Socials 
    let socialsHtml = "";
    for (let j = 0; j < post.user.profile_popup.socials.length; j++) {
      const s = post.user.profile_popup.socials[j];
      socialsHtml += `<img src="${s.src}" alt="${s.alt}">`;
    }

    // Replies 
    let repliesHtml = "";
    for (let j = 0; j < post.replies.length; j++) {
      const r = post.replies[j];
      repliesHtml += `
        <div class="reply-avatar-wrapper">
          <img src="${r.avatar}" alt="${r.alt}" class="reply-avatar">
          <div class="reply-profile-popup">
            <div class="rpp-top">
              <img src="${r.popup.avatar}" alt="avatar" class="rpp-avatar">
              <button class="rpp-follow-btn">Follow</button>
            </div>
            <div class="rpp-name">${r.popup.name} ${r.popup.pro ? `<span class="rpp-pro">PRO</span>` : ""}</div>
            <div class="rpp-handle">${r.popup.handle}</div>
          </div>
        </div>`;
    }

    // Reply 
    let replySection = "";
    if (post.replies.length > 0) {
      replySection = `
        <div class="reply-count">
          ${repliesHtml}
          <span>${post.reply_count}</span>
        </div>`;
    }

    // Text_block
    let textBlockHtml = "";
    if (post.text_block.milestone) {
      textBlockHtml += `<div class="milestone">${post.text_block.milestone}</div>`;
    }
    if (post.text_block.badge) {
      textBlockHtml += `<div class="pg-red">${post.text_block.badge}</div>`;
    }
    textBlockHtml += `<div class="big-title">${post.text_block.title}</div>`;

    html += `
      <div class="block-post">
        <div class="acc-post-wrapper">
          <div class="acc-post">
            <div class="logo-profile">
              <img src="${post.user.avatar}" alt="${post.user.alt}">
            </div>
            <div class="text-name">
              <div class="box-name">
                <div class="name">${post.user.name}</div>
                ${post.user.pro ? `<div class="pro"></div>` : ""}
              </div>
              <div class="box-user-name">${post.user.handle}</div>
            </div>
          </div>
          <div class="profile-popup">
            <div class="popup-top">
              <img src="${post.user.profile_popup.avatar}" alt="${post.user.profile_popup.alt}" class="popup-avatar">
              <button class="popup-follow">Follow</button>
            </div>
            <div class="popup-name">
              ${post.user.profile_popup.name}
              ${post.user.profile_popup.pro ? `<span class="pro"></span>` : ""}
            </div>
            <div class="popup-handle">${post.user.profile_popup.handle}</div>
            <div class="popup-bio">${post.user.profile_popup.bio}</div>
            <div class="popup-socials">${socialsHtml}</div>
          </div>
        </div>

        <div class="text-block">${textBlockHtml}</div>

        <div class="caption">${post.caption}</div>

        <div class="reply-post">
          <div class="btn-read-post">Read post</div>
          ${replySection}
        </div>
      </div>`;
  }

  return html;
}