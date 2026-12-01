export function createTopics(data) {
  const { title, tags } = data.topics;

  let tagsHtml = "";
  for (let i = 0; i < tags.length; i++) {
    tagsHtml += `<span class="tag">${tags[i]}</span>`;
  }

  return `
    <div class="box-topic">
      <div class="name-title">${title}</div>
      <div class="tags-wrapper">
        ${tagsHtml}
      </div>
    </div>`;
}