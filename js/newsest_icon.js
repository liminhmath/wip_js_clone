export function createSideBar(data) {
  const { top, center, bottom } = data.sidebar;

  let iconsHtml = "";
  for (let i = 0; i < center.icons.length; i++) {
    const icon = center.icons[i];
    iconsHtml += `
      <a href="${icon.href}" class="block-icon">
        <svg xmlns="http://www.w3.org/2000/svg"
          viewBox="${icon.viewBox}"
          fill="${icon.fill}"
          ${icon.stroke ? `stroke="${icon.stroke}"` : ""}
          ${icon.stroke_width ? `stroke-width="${icon.stroke_width}"` : ""}
          aria-hidden="true" data-slot="icon" class="icon">
          <path stroke-linecap="round" stroke-linejoin="round" d="${icon.path}"></path>
        </svg>
      </a>`;
  }

  return `
    <!-- Top content -->
    <div class="top-content">
      <div class="logo-wip">
        <a href="${top.logo.href}">
          <img class="img-log-wip" src="${top.logo.image}" alt="${top.logo.alt}">
        </a>
      </div>
    </div>

    <!-- Center content -->
    <div class="center-content">
      ${iconsHtml}
    </div>

    <!-- Bottom content -->
    <div class="bottom-content">
      <a class="join" href="${bottom.join.href}">${bottom.join.label}</a>
      <a class="key" href="${bottom.key.href}">
        <svg xmlns="http://www.w3.org/2000/svg"
          viewBox="${bottom.key.viewBox}"
          fill="currentColor"
          aria-hidden="true" data-slot="icon" class="icon-key">
          <path fill-rule="evenodd" d="${bottom.key.path}" clip-rule="evenodd"></path>
        </svg>
      </a>
    </div>`;
}