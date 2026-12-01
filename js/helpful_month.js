export function createHelpfulMonth(data) {
  const { title, items } = data.helpful_month;

  let itemsHtml = "";
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    itemsHtml += `
      <div class="row-wrapper">
        <div class="no-pill ${item.pill_class}"></div>
        <div class="box-user-row">
          <div class="user-profile"><img src="${item.avatar}" alt="${item.alt}"></div>
          <div class="name-user">${item.name}</div>
          <div class="score">
            ${item.score_badge
              ? `<span class="score-badge">${item.score}</span>`
              : item.score
            }
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="box-post">
      <div class="name-title">${title}</div>
      <div class="helpful-month">
        ${itemsHtml}
      </div>
    </div>`;
}