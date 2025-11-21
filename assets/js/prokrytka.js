const scrollContainer = document.getElementById('scrollContainer');
let scrollPosition = 0;
const scrollSpeed = 1;
let animationId;
let isScrolling = true;

function autoScroll() {
    if (!isScrolling) return;

    scrollPosition += scrollSpeed;
    // Если дошли до конца - возвращаемся в начало
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
        scrollContainer.scrollLeft = 0;
    } else {
        scrollContainer.scrollLeft = scrollPosition;
    }

    animationId = requestAnimationFrame(autoScroll);
}

// Запускаем автоскролл когда страница загрузится
window.addEventListener('load', () => {
    autoScroll();
});

// Пауза при наведении
scrollContainer.addEventListener('mouseenter', () => {
    isScrolling = false;
    cancelAnimationFrame(animationId);
});

// Продолжаем когда мышь убрали
scrollContainer.addEventListener('mouseleave', () => {
    isScrolling = true;
    autoScroll();
});