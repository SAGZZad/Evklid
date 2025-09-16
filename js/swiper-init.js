// Инициализация Swiper
document.addEventListener('DOMContentLoaded', function() {
    const swiper = new Swiper('.swiper-container', {
        // Опции
        direction: 'horizontal',
        loop: true,
        speed: 1000,
        effect: 'fade', // Эффект fade для плавной смены фона
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        
        // Навигационные стрелки
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        
        // Пагинация
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });
});