export function createUpgrade(data) {
  let cardsHtml = "";
  for (let i = 0; i < data.cards.length; i++) {
    const card = data.cards[i];
    cardsHtml += `
      <div class="box-box-card">
        <div class="box-text-card">
          <div class="name-title">${card.icon} ${card.name}</div>
          <div class="text">${card.text}</div>
        </div>
      </div>`;
  }
  return `
    <div class="title">${data.title}</div>
    <div class="box-card">${cardsHtml}</div>`;
}