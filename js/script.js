const headerBurger = document.querySelector('.header__menu');
const headerMobile = document.querySelector('.header-mobile');
const headerMobileBg = document.querySelector('.header-mobile__bg');
const headerMobileClose = document.querySelector('.header-mobile__close');

headerBurger.addEventListener('click', () => {
  headerBurger.classList.toggle('active');
  headerMobile.classList.toggle('active');
});

headerMobileBg.addEventListener('click', () => {
  headerBurger.classList.remove('active');
  headerMobile.classList.remove('active');
})

headerMobileClose.addEventListener('click', () => {
  headerBurger.classList.remove('active');
  headerMobile.classList.remove('active');
})


document.addEventListener('DOMContentLoaded', () => {
  const points = document.querySelectorAll('.header__point');

  points.forEach(point => {
    const link = point.querySelector('.header__link');
    const sublist = point.querySelector('.header__sublist');

    point.addEventListener('click', (e) => {
      if (sublist) {
        if (e.target === link && !point.classList.contains('active')) {
          e.preventDefault();
        }

        if (e.target.classList.contains('header__dropdown')) {
          point.classList.toggle('active');
        }

        if (e.target === point || e.target === link || e.target.closest('.header__dropdown')) {
          point.classList.toggle('active');
        }
      } else {
        point.classList.toggle('active');
      }
    });
  });
});


const headerAside = document.querySelector('.header-mobile__aside');
const headerCaption = document.querySelector('.header-mobile__caption');
const headerList = document.querySelector('.header-mobile__list');
const headerPoints = document.querySelectorAll('.header__point');
const backButton = document.querySelector('.header-mobile__back');

headerPoints.forEach(point => {
  point.addEventListener('click', (e) => {
    const sublist = point.querySelector('.header__sublist');

    if (sublist) {
      e.preventDefault();

      const linkText = point.querySelector('.header__link').innerHTML;

      const sublinks = sublist.querySelectorAll('.header__sublink');

      headerCaption.innerHTML = linkText;

      headerList.innerHTML = '';

      sublinks.forEach(sublink => {
        const newLink = document.createElement('a');
        newLink.className = 'header-mobile__url';
        newLink.href = sublink.href;
        newLink.innerHTML = sublink.innerHTML;
        headerList.appendChild(newLink);
      });

      headerAside.classList.add('active');
    }
  });
});

if (backButton) {
  backButton.addEventListener('click', (e) => {
    e.preventDefault();
    headerAside.classList.remove('active');
  });
}

const heroSlider = new Swiper('.hero__slider', {
  slidesPerView: 1,
  loop: false,

  pagination: {
    el: '.hero__pagination',
    clickable: true
  },
});

const selectionSlider = new Swiper('.selection__slider', {
  slidesPerView: 3,
  spaceBetween: 28,
  loop: false,

  navigation: {
    nextEl: '.selection .main-top__button.next',
    prevEl: '.selection .main-top__button.prev',
  },

  pagination: {
    el: '.selection .main-pagination',
    clickable: true
  },

  breakpoints: {
    1: {
      slidesPerView: 'auto',
      spaceBetween: 12,
    },
    600: {
      spaceBetween: 28,
      slidesPerView: 2,
    },
    901: {
      slidesPerView: 3,
    },
  }
});

const looksSlider = new Swiper('.looks__slider', {
  slidesPerView: 1,
  loop: false,

  navigation: {
    nextEl: '.looks__arrow.next',
    prevEl: '.looks__arrow.prev',
  },

  pagination: {
    el: '.looks .swiper-pagination',
    clickable: true,
  },
});

const aletSlider = new Swiper('.alet__slider', {
  slidesPerView: 1,
  loop: false,

  navigation: {
    nextEl: '.alet__arrow.next',
    prevEl: '.alet__arrow.prev',
  },

  pagination: {
    el: '.alet .swiper-pagination',
    clickable: true,
  },
});

const introSlider = new Swiper('.intro__slider', {
  slidesPerView: 1,
  loop: false,

  pagination: {
    el: '.intro .swiper-pagination',
    clickable: true,
  },
});

const bouSlider = new Swiper('.bou__slider', {
  slidesPerView: 1,
  loop: false,
  navigation: {
    nextEl: '.bou__arrow.next',
    prevEl: '.bou__arrow.prev',
  },
  pagination: {
    el: '.bou__pagination',
    type: 'bullets',
    clickable: true,
    renderBullet: function (index, className) {
      return '<span class="' + className + '">' + (index + 1) + '</span>';
    },
  },
});

const brandsSlider = new Swiper('.brands__slider', {
  slidesPerView: 1,
  loop: false,

  navigation: {
    nextEl: '.brands__arrow.next',
    prevEl: '.brands__arrow.prev',
  },
});

const salesSlider = new Swiper('.sales__slider', {
  slidesPerView: 'auto',
  spaceBetween: 32,
  loop: false,

  navigation: {
    nextEl: '.sales .main-top__button.next',
    prevEl: '.sales .main-top__button.prev',
  },

  breakpoints: {
    0: {
      spaceBetween: 12,
    },
    600: {
      spaceBetween: 32,
    },
  },
});

const transSlider = new Swiper('.trans__slider', {
  slidesPerView: 'auto',
  spaceBetween: 40,
  loop: false,

  navigation: {
    nextEl: '.trans .main-top__button.next',
    prevEl: '.trans .main-top__button.prev',
  },
  breakpoints: {
    0: {
      spaceBetween: 24,
    },
    600: {
      spaceBetween: 40,
    },
  },
});

const workSlider = new Swiper('.work__slider', {
  slidesPerView: 'auto',
  spaceBetween: 36,
  loop: false,

  navigation: {
    nextEl: '.work .main-top__button.next',
    prevEl: '.work .main-top__button.prev',
  },

  pagination: {
    el: '.work .swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    0: {
      spaceBetween: 32,
    },
    600: {
      spaceBetween: 36,
    },
  },
});

const allSlider = new Swiper('.all__slider', {
  slidesPerView: 'auto',
  spaceBetween: 56,
  loop: false,

  navigation: {
    nextEl: '.all .main-top__button.next',
    prevEl: '.all .main-top__button.prev',
  },

  breakpoints: {
    0: {
      spaceBetween: 12,
    },
    600: {
      spaceBetween: 56,
    },
  },
});

const buysSlider = new Swiper('.buys__slider', {
  slidesPerView: 'auto',
  spaceBetween: 32,
  loop: false,

  navigation: {
    nextEl: '.buys .main-top__button.next',
    prevEl: '.buys .main-top__button.prev',
  },

  breakpoints: {
    1: {
      spaceBetween: 12,
    },
    601: {
      spaceBetween: 32,
    }
  }
});

const newsSlider = new Swiper('.news__slider', {
  slidesPerView: 'auto',
  spaceBetween: 32,
  loop: false,

  navigation: {
    nextEl: '.news .main-top__button.next',
    prevEl: '.news .main-top__button.prev',
  },

  breakpoints: {
    1: {
      spaceBetween: 12,
    },
    601: {
      spaceBetween: 32,
    }
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.contacts__tab');
  const contents = {
    first: document.querySelector('.contacts__content.first'),
    second: document.querySelector('.contacts__content.second'),
    third: document.querySelector('.contacts__content.third')
  };
  const images = {
    map: document.querySelector('.contacts__map'),
    first: document.querySelector('.contacts__first-image'),
    second: document.querySelector('.contacts__second-image')
  };
  const tabsContainer = document.querySelector('.contacts__tabs');
  const collaborateBtn = document.querySelector('.contacts__open');

  // Функция для скрытия всех элементов
  function hideAll() {
    Object.values(contents).forEach(content => {
      if (content) content.style.display = 'none';
    });
    Object.values(images).forEach(image => {
      if (image) image.style.display = 'none';
    });
  }

  // Инициализация - показываем первый таб
  hideAll();
  if (contents.first) contents.first.style.display = 'block';
  if (images.map) images.map.style.display = 'block';

  // Обработчик переключения табов
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', function (e) {
      e.preventDefault();

      // Убираем active класс у всех табов
      tabs.forEach(t => t.classList.remove('active'));
      // Добавляем active класс текущему табу
      this.classList.add('active');

      // Скрываем все контенты и изображения
      hideAll();

      // Показываем нужный контент в зависимости от таба
      if (index === 0) {
        // Покупателям
        if (contents.first) contents.first.style.display = 'block';
        if (images.map) images.map.style.display = 'block';
      } else if (index === 1) {
        // Партнерам
        if (contents.second) contents.second.style.display = 'block';
        if (images.first) images.first.style.display = 'block';
      }

      // Показываем табы если они были скрыты
      if (tabsContainer) tabsContainer.style.display = 'grid';
    });
  });

  // Обработчик кнопки "хочу сотрудничать"
  if (collaborateBtn) {
    collaborateBtn.addEventListener('click', function (e) {
      e.preventDefault();

      // Скрываем табы
      if (tabsContainer) tabsContainer.style.display = 'none';

      // Скрываем все контенты и изображения
      hideAll();

      // Показываем форму и второе изображение
      if (contents.third) contents.third.style.display = 'block';
      if (images.second) images.second.style.display = 'block';
    });
  }

  // Обработчик кнопки "назад" на карте
  const backBtn = document.querySelector('.contacts__back');
  if (backBtn) {
    backBtn.addEventListener('click', function (e) {
      e.preventDefault();
      // Здесь можно добавить логику для кнопки "назад" если нужно
    });
  }
});

if (document.querySelector('.dropdown__button')) {
class Dropdown {
  constructor(element) {
    this.element = element;
    this.button = element.querySelector('.dropdown__button');
    this.menu = element.querySelector('.dropdown__menu');
    this.arrow = element.querySelector('.dropdown__arrow');
    this.items = element.querySelectorAll('.dropdown__item');
    this.textElement = element.querySelector('.dropdown__text');

    this.init();
  }

  init() {
    // Toggle dropdown
    this.button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    // Handle item selection
    this.items.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectItem(item);
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!this.element.contains(e.target)) {
        this.close();
      }
    });
  }

  toggle() {
    const isOpen = this.menu.classList.contains('dropdown__menu--show');

    if (isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    // Close all other dropdowns
    document.querySelectorAll('.dropdown__menu--show').forEach(menu => {
      menu.classList.remove('dropdown__menu--show');
    });
    document.querySelectorAll('.dropdown__arrow--open').forEach(arrow => {
      arrow.classList.remove('dropdown__arrow--open');
    });

    this.menu.classList.add('dropdown__menu--show');
    this.arrow.classList.add('dropdown__arrow--open');
  }

  close() {
    this.menu.classList.remove('dropdown__menu--show');
    this.arrow.classList.remove('dropdown__arrow--open');
  }

  selectItem(item) {
    // Remove active class from all items
    this.items.forEach(i => i.classList.remove('dropdown__item--active'));

    // Add active class to selected item
    item.classList.add('dropdown__item--active');

    // Update button text
    const itemText = item.childNodes[0].textContent.trim();
    this.textElement.textContent = itemText;

    // Close dropdown
    this.close();

    // Log selected value
    console.log('Selected:', item.dataset.value, 'Text:', itemText);
  }
}

// Initialize dropdowns
const storeDropdown = new Dropdown(document.getElementById('storeDropdown'));
const categoryDropdown = new Dropdown(document.getElementById('categoryDropdown'));

// Search functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function (e) {
  console.log('Search query:', e.target.value);
});

}



document.addEventListener('DOMContentLoaded', () => {
  const introItems = document.querySelectorAll('.intro__item');

  introItems.forEach(item => {
    // Наведение мыши
    item.addEventListener('mouseenter', () => {
      // Убираем active у всех
      introItems.forEach(i => i.classList.remove('intro__item--active'));
      // Добавляем active к текущему
      item.classList.add('intro__item--active');
    });
  });

  // Опционально: возврат к первому элементу при уходе курсора со всего блока
  const introBlock = document.querySelector('.intro__block');

  introBlock.addEventListener('mouseleave', () => {
    introItems.forEach(i => i.classList.remove('intro__item--active'));
    introItems[0].classList.add('intro__item--active');
  });
});

var acc = document.getElementsByClassName("accordion");
for (let i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}