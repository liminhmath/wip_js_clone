export function createProjects(data) {
  const { title, items, show_more } = data.projects;

  let itemsHtml = "";
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    itemsHtml += `
      <div class="box-project-img">
        <div class="img-pro"><img src="${item.image}" alt="${item.name}"></div>
        <div class="text-pro">
          <div class="name-pro">${item.name}</div>
          <div class="caption-pro">${item.caption}</div>
        </div>
      </div>`;
  }

  return `
    <div class="box-project">
      <div class="name-title">${title}</div>
      ${itemsHtml}
      <a href="${show_more.href}" class="show-more">${show_more.label}</a>
    </div>`;
}