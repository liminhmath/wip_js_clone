export function createSearch(data) {
  const search = data.search;

  return `
    <div class="search-btn">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${search.icon.viewBox}" fill="currentColor" aria-hidden="true" data-slot="icon" class="size-4 shrink-0 text-gray-500 peer-focus:text-blue-500">
        <path fill-rule="evenodd" d="${search.icon.path}" clip-rule="evenodd"></path>
      </svg>
      <input type="text" placeholder="${search.placeholder}">
    </div>
  `;
}