
// Нахожу header:
const header = document.querySelector('.header');

// Слушаю скрол на всем документе:
window.addEventListener('scroll', () => {

	// Если смещение по оси Y больше 0-нуля, добавляю к header класс header--fixed:
	if (window.pageYOffset > 0) {
		header.classList.add('header--fixed');

	} else {
		// Если смещение по оси Y меньше или равно 0-нулю, удаляю класс header--fixed:
		header.classList.remove('header--fixed');
	}

});




