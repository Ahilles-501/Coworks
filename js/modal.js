
// Нахожу все кнопки которые открывают мод. окно по дата атрибуту [data-action="modal"]:
const openModalBtns = document.querySelectorAll('[data-action="modal"]');
// Нахожу модальное окно:
const modal = document.querySelector('.modal');
// Нахожу кнопку закрытия мод. окна:
const closeModal = document.querySelector('.modal__close');
// Нахожу кнопку "Отправить заявку" в мод. окне по дата атрибуту [data-action-close="modal"]:
const closeModalAction = document.querySelector('[data-action-close="modal"]');

// Нахожу блок с контентом мод. окна:
const modalBody = document.querySelector('.modal__body');

// Перебираю все кнопки которые открывают мод. окно:
openModalBtns.forEach((item,) => {

	// Вешаю прослушку:
	item.addEventListener('click', () => {

		// Добавляю класс modal--open для открытия  мод. окна:
		modal.classList.add('modal--open');
		// Убираю скрол по классу no-scroll когда мод. окно открыто:
		document.body.classList.add('no-scroll');
	});
});

// Слушаю клик по кнопке закрытия мод. окна:
closeModal.addEventListener('click', () => {

	// Удаляю класс modal--open для закрытия мод. окна:
	modal.classList.remove('modal--open');
	// Удаляю класс no-scroll для того что- бы страница скролилась:
	document.body.classList.remove('no-scroll');
});
// Закрытие мод. окна при клике по кнопке "Отправить заявку":
closeModalAction.addEventListener('click', () => {
	// Удаляю класс modal--open для закрытия мод. окна:
	modal.classList.remove('modal--open');
	// Удаляю класс no-scroll для того что- бы страница скролилась:
	document.body.classList.remove('no-scroll');
});

// Закрытие мод. окна при клике по оверлею:

// Слушаю клик по мод. окну:
modal.addEventListener('click', () => {
	// Удаляю класс modal--open для закрытия мод. окна:
	modal.classList.remove('modal--open');
	// Удаляю класс no-scroll для того что- бы страница скролилась:
	document.body.classList.remove('no-scroll');
});

// Слушаю клик непосредственно внутри мод. окна:
modalBody.addEventListener('click', (e) => {
	// Запрещаю кликам из содержимого мод. окна,
	// "ВСПЛЫВАТЬ НАВЕРХ К РОДИТЕЛЮ" при помощи stopPropagation():
	e.stopPropagation();
});

// Закрытие мод. окна нажатием Escape на клавиатуре:
document.addEventListener('keydown', (e) => {
	if (e.key == 'Escape') {
		// Удаляю класс modal--open для закрытия мод. окна:
		modal.classList.remove('modal--open');
		// Удаляю класс no-scroll для того что- бы страница скролилась:
		document.body.classList.remove('no-scroll');
	}
});