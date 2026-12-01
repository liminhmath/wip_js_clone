export function createPosts(posts) {
  let html = "";

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    // Socials
    let socialsHtml = "";
    for (let j = 0; j < post.author.socials.length; j++) {
      socialsHtml += `<img src="${post.author.socials[j]}" alt="popup">`;
    }

    // Replies
    let repliesHtml = "";
    for (let j = 0; j < post.replies.length; j++) {
      const r = post.replies[j];
      repliesHtml += `
        <div class="reply-avatar-wrapper">
          <img src="${r.avatar}" alt="reply" class="reply-avatar">
          <div class="reply-profile-popup">
            <div class="rpp-top">
              <img src="${r.avatar}" alt="avatar" class="rpp-avatar">
              <button class="rpp-follow-btn">Follow</button>
            </div>
            <div class="rpp-name">${r.name} ${r.isPro ? `<span class="rpp-pro">PRO</span>` : ""}</div>
            <div class="rpp-handle">${r.username}</div>
          </div>
        </div>`;
    }

    // Reply 
    let replySection = "";
    if (post.replies.length > 0) {
      replySection = `
        <div class="reply-count">
          ${repliesHtml}
          <span>${post.replyCount} replies</span>
        </div>`;
    }

    // Text block
    let textBlockHtml = "";
    if (post.tag === "MILESTONE") {
      textBlockHtml += `<div class="milestone">Milestone</div>`;
    }
    if (post.tag === "TRENDING") {
      textBlockHtml += `<div class="pg-red">TRENDING</div>`;
    }
    textBlockHtml += `<div class="big-title">${post.title}</div>`;

    html += `
      <div class="block-post">
        <div class="acc-post-wrapper">
          <div class="acc-post">
            <div class="logo-profile">
              <img src="${post.author.avatar}" alt="${post.author.name}">
            </div>
            <div class="text-name">
              <div class="box-name">
                <div class="name">${post.author.name}</div>
                ${post.author.isPro ? `<div class="pro"></div>` : ""}
              </div>
              <div class="box-user-name">${post.author.username}</div>
            </div>
          </div>
          <div class="profile-popup">
            <div class="popup-top">
              <img src="${post.author.avatar}" alt="${post.author.name}" class="popup-avatar">
              <button class="popup-follow">Follow</button>
            </div>
            <div class="popup-name">
              ${post.author.name}
              ${post.author.isPro ? `<span class="pro"></span>` : ""}
            </div>
            <div class="popup-handle">${post.author.username}</div>
            <div class="popup-bio">${post.author.bio.replace(/\n/g, "<br>")}</div>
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