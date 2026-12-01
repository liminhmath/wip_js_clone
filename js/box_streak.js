export function createStreaks(data) {
  const { title, items } = data.streaks;

  let itemsHtml = "";
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    itemsHtml += `
      <div class="streak-row">
        <div class="streak-img"><img src="${item.avatar}" alt="${item.alt}"></div>
        <div class="streak-text">
          <div class="profile-name">${item.name}</div>
          ${item.pro ? `<div class="pro"></div>` : ""}
        </div>
        <div class="streak-number">${item.streak}</div>
      </div>`;
  }

  return `
    <div class="box-streak">
      <div class="name-title">${title}</div>
      ${itemsHtml}
    </div>`;
}