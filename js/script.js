const menuBtn = document.getElementById('menuBtn');
const menuIcon = document.getElementById('menuIcon');
const menu = document.querySelector('.menu');

if (menuBtn && menuIcon && menu) {
    const setMenu = (isOpen) => {
        menu.classList.toggle('open', isOpen);
        menuIcon.src = isOpen ? 'icons/cancel.svg' : 'icons/menu.svg';
        menuBtn.setAttribute('aria-expanded', isOpen);
        menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    };

    menuBtn.addEventListener('click', () => {
        setMenu(!menu.classList.contains('open'));
    });

    document.addEventListener('click', (event) => {
        if (!menu.contains(event.target) && !menuBtn.contains(event.target)) {
            setMenu(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenu(false);
        }
    });
}