// Бургер меню
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.overlay');
    const body = document.body;
    
    // Проверяем, что элементы существуют
    if (!burger || !mobileMenu || !overlay) {
        console.error('Не найдены необходимые элементы для бургер-меню');
        return;
    }
    
    // Функция открытия/закрытия меню
    function toggleMenu() {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }
    
    // Клик по бургеру
    burger.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Клик по overlay
    overlay.addEventListener('click', toggleMenu);
    
    // Клик по ссылкам в мобильном меню
    const mobileLinks = document.querySelectorAll('.mobile-nav-list__item__link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            toggleMenu();
        });
    });
    
    // Закрытие меню при изменении размера окна
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024 && mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
    
    // Закрытие меню при клике вне области
    document.addEventListener('click', function(e) {
        if (mobileMenu.classList.contains('active') && 
            !e.target.closest('.mobile-menu') && 
            !e.target.closest('.burger')) {
            toggleMenu();
        }
    });
});