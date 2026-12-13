// Нахожу все блоки аккордиона:

const accordion = document.querySelectorAll('.accordion');

// Перебираю все блоки методом ForEach:

accordion.forEach((item) => {
	item.addEventListener('click', (event) => {

		// Проверяю, был ли клик внутри кнопки:
		// Проверка идет на то, был ли клик внутри кнопки на элементе который размещен внутри кнопки:
		// т.е. внутри кнопки с классом accordion__btn в моем случае это кнопка:

		if (event.target.closest('.accordion__btn')) {
			// Добавляю класс accordion--open, для того что бы показать контент:
			const isOpend = item.classList.toggle('accordion--open');
			// Нахожу шконку плюс+
			const img = item.querySelector('.accordion__icon');
			const content = item.querySelector('.accordion__content');

			if (isOpend == true) {
				// Меняю шконку плюс+ на минус-:
				img.src = "./img/icons/btn-minus.svg";
				// Добавляю блоку с контентом нужную высоту:
				content.style.maxHeight = content.scrollHeight + 'px';

			} else {
				// Меняю шконку минус- на плюс+:
				img.src = "./img/icons/btn-plus.svg";
				// Убираю высоту до 0-нуля:
				content.style.maxHeight = '0px';

			}
		}
	});
});
