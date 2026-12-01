export function createProMembers(data) {
  let html = `<div class="pro-user-title">${data.title}</div>
  <div class="pro-user-grid">`;

  for (let i = 0; i < data.members.length; i++) {
    html += `<div class="pro-avatar">
      <img src="${data.members[i].src}" alt="user pro">
    </div>`;
  }

  html += `</div>`;
  return html;
}