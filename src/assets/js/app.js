document.addEventListener('DOMContentLoaded', () => {
	const devopsSubtitles = document.querySelectorAll('.devops__subtitle')
	const devopsNavigation = document.querySelector('.devops__navigation')
	if (devopsSubtitles && devopsNavigation) {
		const devopsNavigationItems = []

		// Создаем массив HTML-строк для пунктов списка
		devopsSubtitles.forEach((devopsSubtitle, index) => {
			const id = `devops${index + 1}` // Уникальный ID
			devopsSubtitle.id = id // Присваиваем ID заголовку
			devopsNavigationItems.push(`
				<li class='d-f ai-c devops__item'>
					<a href='#${id}'>${devopsSubtitle.textContent.trim()}</a>
				</li>
			`)
		})

		// Присваиваем итоговую строку HTML элементу devopsNavigation
		devopsNavigation.innerHTML = devopsNavigationItems.join('')
	}

	// Обновление расстояния при скролле
	window.addEventListener('scroll', () => {
		const devopsSubtitles = document.querySelectorAll('.devops__subtitle')

		devopsSubtitles.forEach((devopsSubtitle, i) => {
			const distance = getDistanceFromScreenTop(devopsSubtitle)

			if (distance < 200) {
				const devopsItems = document.querySelectorAll('.devops__item')
				devopsItems.forEach(devopsItem => {
					devopsItem.classList.remove('devops__item--active')
				})
				devopsItems[i].classList.add('devops__item--active')
			}

			if (i === 0) {
				if (distance > 20) {
					const devopsItems = document.querySelectorAll('.devops__item')
					devopsItems.forEach(devopsItem => {
						devopsItem.classList.remove('devops__item--active')
					})
				}
			}
		})
	})

	function isMobileDevice() {
		return (
			'ontouchstart' in window ||
			navigator.maxTouchPoints > 0 ||
			navigator.msMaxTouchPoints > 0
		)
	}

	const introSwiperConfig = {
		effect: 'fade', // Эффект затухания

		pagination: {
			el: '.intro__swiper-pagination',
			clickable: true,
		},
		fadeEffect: {
			crossFade: true, // Плавное затухание
		},
		loop: true,
		spaceBetween: 10,

		watchSlidesProgress: true,
	}

	if (isMobileDevice()) {
		introSwiperConfig.autoplay = {
			delay: 5000, // Задержка между слайдами в миллисекундах
			disableOnInteraction: false, // Не отключать автоплей при взаимодействии
		}
	}

	// swiper intro
	const introSwiper = new Swiper('.intro__swiper-main', introSwiperConfig)

	let introIsMouseOverSwiper = false
	let isFirstIntroSlide = true

	introSwiper.on('slideChange', function () {
		const progressBar = document
			.querySelector('.intro__swiper-pagination')
			.querySelector('.swiper-pagination-bullet-active')

		if (isFirstIntroSlide) {
			isFirstIntroSlide = false
			progressBar.classList.add('swiper-pagination-bullet-transition-5')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-transition-5')
		}

		progressBar.addEventListener('animationend', myEndFunction)

		// Retrigger Animation on Slide Change

		function myEndFunction() {
			if (!isMobileDevice()) {
				introSwiper.slideNext()
			}
		}

		// Если мышь находится над `.intro__swiper`, ставим анимацию на паузу
		if (introIsMouseOverSwiper) {
			progressBar.classList.add('swiper-pagination-bullet-active-paused')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-active-paused')
		}
	})

	// Наведение мыши на `.intro__swiper`
	document.querySelectorAll('.intro__swiper-main').forEach(item => {
		if (!isMobileDevice()) {
			item.addEventListener('mouseenter', function () {
				introIsMouseOverSwiper = true

				const progressBar = document
					.querySelector('.intro__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.add('swiper-pagination-bullet-active-paused')
				}
			})
			// Убираем мышь с `.intro__swiper`
			item.addEventListener('mouseleave', function () {
				introIsMouseOverSwiper = false

				const progressBar = document
					.querySelector('.intro__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.remove('swiper-pagination-bullet-active-paused')
				}
			})
		}
	})

	// dropdown hover
	const dropdowns = document.querySelectorAll('.header__dropdown')

	// Перебираем все dropdown элементы
	dropdowns.forEach(dropdown => {
		const dropdownContent = dropdown.querySelector('.header__dropdown-content')
		const dropdownTop = dropdown.querySelector('.header__dropdown-top')

		// Добавляем класс visible при наведении на dropdown-top
		dropdownTop.addEventListener('mouseover', () => {
			dropdownContent.classList.add('visible')
			dropdownTop.classList.add('header__dropdown-top--active')
			dropdownContent.style.zIndex = '1' // Устанавливаем z-index сразу
		})
		// Убираем класс visible при уходе курсора с dropdown
		dropdown.addEventListener('mouseleave', () => {
			dropdownContent.classList.remove('visible')
			dropdownTop.classList.remove('header__dropdown-top--active')

			// Ожидаем 0.5 секунды перед изменением z-index
			setTimeout(() => {
				dropdownContent.style.zIndex = '-1'
			}, 300) // 500 миллисекунд
		})
	})

	// burger dropdown
	const burgerDropdowns = document.querySelectorAll('.burger-menu__dropdown')

	// Перебираем все dropdown элементы
	burgerDropdowns.forEach(dropdown => {
		const dropdownContent = dropdown.querySelector(
			'.burger-menu__dropdown-content'
		)
		const dropdownTop = dropdown.querySelector('.burger-menu__dropdown-top')

		dropdownTop.addEventListener('mouseover', () => {
			if (!isMobileDevice) {
				if (dropdownContent.classList.contains('visible')) {
					dropdownContent.classList.remove('visible')
					dropdownTop.classList.remove('burger-menu__dropdown-top--active')

					// Ожидаем 0.5 секунды перед изменением z-index
					setTimeout(() => {
						dropdownContent.style.zIndex = '-1'
					}, 300) // 500 миллисекунд
				} else {
					dropdownContent.classList.add('visible')
					dropdownTop.classList.add('burger-menu__dropdown-top--active')
					dropdownContent.style.zIndex = '1' // Устанавливаем z-index сразу
				}
			} else {
			}
		})

		dropdownTop.addEventListener('click', () => {
			if (dropdownContent.classList.contains('visible')) {
				dropdownContent.classList.remove('visible')
				dropdownTop.classList.remove('burger-menu__dropdown-top--active')

				// Ожидаем 0.5 секунды перед изменением z-index
				setTimeout(() => {
					dropdownContent.style.zIndex = '-1'
				}, 300) // 500 миллисекунд
			} else {
				dropdownContent.classList.add('visible')
				dropdownTop.classList.add('burger-menu__dropdown-top--active')
				dropdownContent.style.zIndex = '1' // Устанавливаем z-index сразу
			}
		})

		//  Убираем класс visible при уходе курсора с dropdown
		dropdown.addEventListener('mouseleave', () => {
			dropdownContent.classList.remove('visible')
			dropdownTop.classList.remove('burger-menu__dropdown-top--active')

			// Ожидаем 0.5 секунды перед изменением z-index
			setTimeout(() => {
				dropdownContent.style.zIndex = '-1'
			}, 300) // 500 миллисекунд
		})
	})

	let cloudeIsMouseOverSwiper = false

	const cloudSwiperConfig = {
		slidesPerView: 1, // Можно оставить несколько слайдов видимыми
		loop: true, // Цикличная прокрутка
		pagination: {
			el: '.cloud__swiper-pagination', // Элемент для пагинации
			clickable: true, // Пагинация кликабельна
		},
		navigation: {
			nextEl: '.cloud__swiper-button-next', // Кнопка "вперёд"
			prevEl: '.cloud__swiper-button-prev', // Кнопка "назад"
		},
		centeredSlides: true,
		watchSlidesProgress: true,
		breakpoints: {
			576: {
				slidesPerView: 1.4,
			},
		},
	}

	// Добавляем параметры для автоперелистывания, если это мобильное устройство
	if (isMobileDevice()) {
		cloudSwiperConfig.autoplay = {
			delay: 5000, // Задержка между слайдами в миллисекундах
			disableOnInteraction: false, // Не отключать автоплей при взаимодействии
		}
	}

	// cloud swiper
	const cloudSwiper = new Swiper('.cloud__swiper', cloudSwiperConfig)

	let isFirstCloudSlide = true

	cloudSwiper.on('slideChange', function () {
		const progressBar = document
			.querySelector('.cloud__swiper-pagination')
			.querySelector('.swiper-pagination-bullet-active')

		if (isFirstCloudSlide) {
			isFirstCloudSlide = false
			progressBar.classList.add('swiper-pagination-bullet-transition-5')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-transition-5')
		}

		progressBar.addEventListener('animationend', myEndFunction)

		// Retrigger Animation on Slide Change

		function myEndFunction() {
			if (!isMobileDevice()) {
				cloudSwiper.slideNext()
			}
		}

		// Если мышь находится над `.cloud__swiper`, ставим анимацию на паузу
		if (cloudeIsMouseOverSwiper) {
			progressBar.classList.add('swiper-pagination-bullet-active-paused')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-active-paused')
		}
	})

	// Наведение мыши на `.cloud__swiper`
	document.querySelectorAll('.cloud__swiper').forEach(item => {
		if (!isMobileDevice()) {
			item.addEventListener('mouseenter', function () {
				cloudeIsMouseOverSwiper = true

				const progressBar = document
					.querySelector('.cloud__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.add('swiper-pagination-bullet-active-paused')
				}
			})

			// Убираем мышь с `.cloud__swiper`
			item.addEventListener('mouseleave', function () {
				cloudeIsMouseOverSwiper = false

				const progressBar = document
					.querySelector('.cloud__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.remove('swiper-pagination-bullet-active-paused')
				}
			})
		}
	})

	// accordion
	document.querySelectorAll('.accordion__item-top').forEach(itemTop => {
		const item = itemTop.parentNode

		itemTop.addEventListener('click', () => {
			const content = item.querySelector('.accordion__content')

			if (item.classList.contains('accordion__item--visible')) {
				// Закрытие элемента
				item.classList.remove('accordion__item--visible')
				content.style.height = 0
				// toggleButton.textContent = '+' // Меняем знак на "+"
			} else {
				// Закрываем все открытые элементы
				if (!item.classList.contains('accordion__item--multiply')) {
					document.querySelectorAll('.accordion__item').forEach(i => {
						i.classList.remove('accordion__item--visible')
						i.querySelector('.accordion__content').style.height = 0
						// i.querySelector('.accordion__toggle-button').textContent = '+' // Меняем знак на "+"
					})
				}

				// Открытие текущего элемента
				item.classList.add('accordion__item--visible')
				content.style.height = content.scrollHeight + 'px'
				// toggleButton.textContent = '-' // Меняем знак на "-"
			}
		})
	})

	const benefitsSwiperConfig = {
		spaceBetween: 10, // Промежуток между слайдами в пикселях
		slidesPerView: 1.3,
		centeredSlides: true,
		loop: true,

		pagination: {
			el: '.benefits__swiper-pagination', // Элемент для пагинации
			clickable: true, // Пагинация кликабельна
		},
		navigation: {
			nextEl: '.benefits__swiper-button-next', // Кнопка "вперёд"
			prevEl: '.benefits__swiper-button-prev', // Кнопка "назад"
		},

		breakpoints: {
			1025: {
				slidesPerView: 4,
				centeredSlides: false,

				spaceBetween: 32, // Промежуток между слайдами в пикселях
			},

			769: {
				spaceBetween: 20, // Промежуток между слайдами в пикселях

				slidesPerView: 1.9,
			},
		},
	}
	if (isMobileDevice()) {
		benefitsSwiperConfig.autoplay = {
			delay: 5000, // Задержка между слайдами в миллисекундах
			disableOnInteraction: false, // Не отключать автоплей при взаимодействии
		}
	}
	// benefits swiper
	const benefitsSwiper = new Swiper('.benefits__swiper', benefitsSwiperConfig)

	let benefitseIsMouseOverSwiper = false
	let isFirstBenefitsSlide = true

	benefitsSwiper.on('slideChange', function () {
		const progressBar = document
			.querySelector('.benefits__swiper-pagination')
			.querySelector('.swiper-pagination-bullet-active')

		if (isFirstBenefitsSlide) {
			isFirstBenefitsSlide = false
			progressBar.classList.add('swiper-pagination-bullet-transition-5')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-transition-5')
		}

		progressBar.addEventListener('animationend', myEndFunction)

		// Retrigger Animation on Slide Change

		function myEndFunction() {
			benefitsSwiper.slideNext()
		}

		// Если мышь находится над `.benefits__swiper`, ставим анимацию на паузу
		if (benefitseIsMouseOverSwiper) {
			progressBar.classList.add('swiper-pagination-bullet-active-paused')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-active-paused')
		}
	})

	// Флаг для отслеживания состояния мыши

	// Наведение мыши на `.benefits__swiper`
	document.querySelectorAll('.benefits__swiper').forEach(item => {
		if (!isMobileDevice()) {
			item.addEventListener('mouseenter', function () {
				benefitseIsMouseOverSwiper = true

				const progressBar = document
					.querySelector('.benefits__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.add('swiper-pagination-bullet-active-paused')
				}
			})

			// Убираем мышь с `.benefits__swiper`
			item.addEventListener('mouseleave', function () {
				benefitseIsMouseOverSwiper = false

				const progressBar = document
					.querySelector('.benefits__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.remove('swiper-pagination-bullet-active-paused')
				}
			})
		}
	})

	const newsSwiperConfig = {
		spaceBetween: 12, // Промежуток между слайдами в пикселях
		slidesPerView: 1.2,
		centeredSlides: true,
		loop: true,

		pagination: {
			el: '.news__swiper-pagination', // Элемент для пагинации
			clickable: true, // Пагинация кликабельна
		},
		navigation: {
			nextEl: '.news__swiper-button-next', // Кнопка "вперёд"
			prevEl: '.news__swiper-button-prev', // Кнопка "назад"
		},

		breakpoints: {
			1025: {
				spaceBetween: 32, // Промежуток между слайдами в пикселях

				slidesPerView: 3,
				centeredSlides: false,
				navigation: {
					nextEl: '.news__swiper-button-next-desktop', // Кнопка "вперёд"
					prevEl: '.news__swiper-button-prev-desktop', // Кнопка "назад"
				},
			},

			769: {
				spaceBetween: 20, // Промежуток между слайдами в пикселях

				slidesPerView: 2.5,
			},
		},
	}
	if (isMobileDevice()) {
		newsSwiperConfig.autoplay = {
			delay: 5000, // Задержка между слайдами в миллисекундах
			disableOnInteraction: false, // Не отключать автоплей при взаимодействии
		}
	}

	// benefits swiper
	const newsSwiper = new Swiper('.news__swiper', newsSwiperConfig)

	let newseIsMouseOverSwiper = false
	let isFirstNewssSlide = true

	newsSwiper.on('slideChange', function () {
		const progressBar = document
			.querySelector('.news__swiper-pagination')
			.querySelector('.swiper-pagination-bullet-active')

		if (isFirstNewssSlide) {
			isFirstNewssSlide = false
			progressBar.classList.add('swiper-pagination-bullet-transition-5')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-transition-5')
		}

		progressBar.addEventListener('animationend', myEndFunction)

		// Retrigger Animation on Slide Change

		function myEndFunction() {
			newsSwiper.slideNext()
		}

		// Если мышь находится над `.news__swiper`, ставим анимацию на паузу
		if (newseIsMouseOverSwiper) {
			progressBar.classList.add('swiper-pagination-bullet-active-paused')
		} else {
			progressBar.classList.remove('swiper-pagination-bullet-active-paused')
		}
	})

	// Флаг для отслеживания состояния мыши

	// Наведение мыши на `.news__swiper`
	document.querySelectorAll('.news__swiper').forEach(item => {
		if (!isMobileDevice()) {
			item.addEventListener('mouseenter', function () {
				newseIsMouseOverSwiper = true

				const progressBar = document
					.querySelector('.news__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.add('swiper-pagination-bullet-active-paused')
				}
			})

			// Убираем мышь с `.news__swiper`
			item.addEventListener('mouseleave', function () {
				newseIsMouseOverSwiper = false

				const progressBar = document
					.querySelector('.news__swiper-pagination')
					.querySelector('.swiper-pagination-bullet-active')

				if (progressBar) {
					progressBar.classList.remove('swiper-pagination-bullet-active-paused')
				}
			})
		}
	})

	// заглушка

	const chooseOrderButtons = document.querySelectorAll('.choose__order-button')

	chooseOrderButtons.forEach(chooseOrderButton => {
		chooseOrderButton.addEventListener('click', e => {
			e.stopPropagation()
		})
	})

	// filters

	const filters = document.querySelectorAll('.filter')
	const items = document.querySelectorAll('.accordion__item')

	const filterButtonClick = button => {
		filters.forEach(button => {
			button.classList.remove('filter--active')
		})
		button.classList.add('filter--active')
	}

	// Функция для обновления видимости элементов в зависимости от активного фильтра
	const updateItemsVisibility = () => {
		const activeFilter = document.querySelector('.filter--active')
		const filterType = activeFilter
			? activeFilter.getAttribute('data-filter')
			: ''
		const filterText = activeFilter
			? activeFilter.textContent.toLowerCase()
			: ''

		items.forEach(item => {
			if (
				filterText === 'all' ||
				item.getAttribute('data-type') === filterType ||
				filterType === ''
			) {
				item.classList.remove('hidden')
				item.style.display = '' // Восстанавливаем отображение
			} else {
				item.classList.add('hidden')
			}
		})
	}

	// Обработка кликов по фильтрам
	filters.forEach(filter => {
		filter.addEventListener('click', () => {
			filterButtonClick(filter)
			updateItemsVisibility()
		})
	})

	// Инициализация страницы в зависимости от активного фильтра
	updateItemsVisibility()

	const screenWidth = window.innerWidth

	// news filters
	const grid = document.querySelector('.grid')
	const iso = new Isotope(grid, {
		itemSelector: '.element-item',
		layoutMode: 'masonry',
		masonry: {
			gutter: screenWidth > 1024 ? 30 : screenWidth > 575 ? 20 : 15, // задаёт отступы в пикселях
		},
	})

	// Добавьте обработчики фильтров
	document.querySelectorAll('.blog__filter').forEach(button => {
		button.addEventListener('click', () => {
			const filterValue = button.getAttribute('data-filter')
			iso.arrange({ filter: filterValue })
		})
	})

	const blogFilters = document.querySelectorAll('.blog__filter')

	const blogFiltersClickHandler = newActiveFilter => {
		blogFilters.forEach(filter => {
			filter.classList.remove('filter--active')
		})

		newActiveFilter.classList.add('filter--active')
	}

	blogFilters.forEach(filter => {
		filter.addEventListener('click', () => {
			blogFiltersClickHandler(filter)
		})
	})

	// burger
	const burger = document.querySelector('.burger')
	const burgerButton = document.querySelector('.burger__button')
	const burgerMenu = document.querySelector('.burger-menu')
	const burgerTransitionTime = 700

	burger.addEventListener('click', () => {
		if (burgerButton.classList.contains('burger__button--open')) {
			document.body.classList.add('overflow-hidden')
			burgerMenu.classList.add('z2')
			burgerMenu.classList.remove('z-1')
			burgerMenu.classList.add('burger-menu--open')
			burgerButton.classList.remove('burger__button--open')
			burgerButton.classList.add('burger__button--close')
		} else {
			burgerMenu.classList.remove('burger-menu--open')
			burgerButton.classList.add('burger__button--open')
			burgerButton.classList.remove('burger__button--close')
			document.body.classList.remove('overflow-hidden')

			setTimeout(() => {
				burgerMenu.classList.remove('z2')
				burgerMenu.classList.add('z-1')
			}, burgerTransitionTime)
		}
	})

	const burgerMenuLinks = document.querySelectorAll('.burger-menu__link')

	burgerMenuLinks.forEach(link => {
		link.addEventListener('click', () => {
			burgerMenu.classList.remove('burger-menu--open')
			burgerButton.classList.add('burger__button--open')
			burgerButton.classList.remove('burger__button--close')
			document.body.classList.remove('overflow-hidden')

			setTimeout(() => {
				burgerMenu.classList.remove('z2')
				burgerMenu.classList.add('z-1')
			}, burgerTransitionTime)
		})
	})

	const headerButtons = document.querySelectorAll('.header__button')
	headerButtons.forEach(headerButton => {
		headerButton.addEventListener('click', () => {
			const popupType1 = document.querySelector('.popup--type1')
			popupType1.style.opacity = '1'
			popupType1.style.zIndex = 5
		})
	})

	const popups = document.querySelectorAll('.popup')
	const popupContent = document.querySelector('.popup__content')
	const popupCloses = document.querySelectorAll('.popup__close')

	popupContent.addEventListener('click', e => {
		e.stopPropagation()
	})

	popupCloses.forEach((popupClose, i) => {
		popupClose.addEventListener('click', () => {
			closePopup(popups[i])
		})
	})

	popups.forEach(popup => {
		popup.addEventListener('click', () => {
			closePopup(popup)
		})
	})

	const closePopup = popup => {
		popup.style.opacity = 0

		setTimeout(() => {
			popup.style.zIndex = -1
		}, 500)
	}

	function getDistanceFromScreenTop(element) {
		const rect = element.getBoundingClientRect()
		return rect.top // Расстояние от верхней части экрана до элемента
	}
})
