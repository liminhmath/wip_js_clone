export function createCards(data) {
  const { cards } = data;

  let cardsHtml = "";
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];

    const iconHtml = typeof card.icon === "object"
      ? card.icon.type === "emoji"
        ? card.icon.value
        : `<img src="${card.icon.src}" alt="${card.icon.alt}">`
      : card.icon;

    cardsHtml += `
      <div class="box-card ${card.bg}">
        <div class="card-top">
          <div class="card-data">
            <div class="name">${card.name}</div>
            <div class="caption">${card.caption}</div>
          </div>
          <div class="icon">${iconHtml}</div>
        </div>
        <div class="box-card-bottom">
          <img class="avatar" src="${card.avatar}" alt="${card.username}">
          <span class="user-name">${card.username}</span>
        </div>
      </div>`;
  }

  return `<div class="block-card">${cardsHtml}</div>`;
}