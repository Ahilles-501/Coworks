// Скрипт, кнопка скрола на верх страницы:
const scrolButton = document.querySelector('#scrolToToopBtn');

// Слушаю событие скрола на странице
window.addEventListener('scroll', function () {

	//console.log('window.innerHeight', window.innerHeight);
	//console.log('window.pageYOffset', window.pageYOffset);

	// Если пользователь проскролил страницу по высоте бол.> чем высота экрана:
	if (window.pageYOffset > window.innerHeight) {
		// Тогда к кнопке добавить класс top-link--visible, что-бы отобразить её:
		scrolButton.classList.add('top-link--visible');
	} else {
		// Удалить класс top-link--visible, что-бы скрыть кнопку:
		scrolButton.classList.remove('top-link--visible');
	}
});






