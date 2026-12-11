const openMobileNav = document.querySelector('.header__nav-btn');
const closeMobileNav = document.querySelector('.mobile__nav-btn');
const mobileNav = document.querySelector('.mobile-nav');

// Нахожу элементы в mobile-nav-list"
const mobileNavLink = mobileNav.querySelectorAll('a, button');


// Вешаю прослушку по клику на кнопку моб. навигации:
openMobileNav.addEventListener('click', () => {
	// По клику добавляю класс mobile-nav--open к блоку с моб. навигацией:
	mobileNav.classList.add('mobile-nav--open')
	// Добавляю no-scroll у тега body, что-бы вылючить скрол на странице:
	document.body.classList.add('no-scroll');
});

closeMobileNav.addEventListener('click', () => {
	mobileNav.classList.remove('mobile-nav--open')
	// Добавляю класс no-scroll у тега body, что-бы выключить скрол на странице:
	document.body.classList.remove('no-scroll');
});
// перебираю все ссылки в моб. навигации:
mobileNavLink.forEach((item,) => {
	// Вешаю прослушку на каждую ссылку в моб. навигации:
	item.addEventListener('click', () => {
		// Закрываю моб. навигацию удаляя клас mobile-nav--open:
		mobileNav.classList.remove('mobile-nav--open')
		// Удаляю no-scroll у тега body, что-бы включить скрол на странице:
		document.body.classList.remove('no-scroll');
	});
});
