const allTags = document.querySelectorAll('.tag');
let hideTimer;

allTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        clearTimeout(hideTimer);
        
        const parentPost = tag.closest('.caption');
        const popup = parentPost.querySelector('.tag-popup');

        if (popup) {
            const rect = tag.getBoundingClientRect();
            popup.style.display = 'block';

            const left = rect.left + (rect.width / 2) - 140;
            const top = rect.bottom + window.scrollY + 5;
            
            popup.style.left = Math.max(10, left) + 'px';
            popup.style.top = top + 'px';

            popup.onmouseenter = () => clearTimeout(hideTimer);
            popup.onmouseleave = () => {
                popup.style.display = 'none';
            };
        }
    });

    tag.addEventListener('mouseleave', () => {
        const parentPost = tag.closest('.caption');
        const popup = parentPost.querySelector('.tag-popup');
        
        if (popup) {
            hideTimer = setTimeout(() => {
                popup.style.display = 'none';
            }, 300);
        }
    });
});