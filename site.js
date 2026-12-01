const routes = {
  imandra: {
    label: 'Дневная поездка',
    title: 'Имандра с высоты',
    description: 'Поездка за видами на озеро и сопки. Если хочется подняться на Нюдуайвенч, обсудите с гидами состояние дороги и расстояние пешком.',
    detail: 'Остановки, длительность и стоимость',
    photos: [
      { file: 'imandra.jpg', alt: 'Имандра и сопки на горизонте', caption: 'Имандра с высоты' },
      { file: 'imandra-winter-hills.jpg', alt: 'Заснеженные сопки и ель на закате', caption: 'Зимние окрестности Мончегорска' },
      { file: 'winter.jpg', alt: 'Группа на заснеженной тропе у города', caption: 'Зимняя прогулка из карточки команды' }
    ],
    action: 'Обсудить поездку к Имандре'
  },
  aurora: {
    label: 'Вечерняя поездка',
    title: 'За северным сиянием',
    description: 'Если хотите увидеть сияние, обсудите с Викторией вечера, которые у вас свободны. Возможность выезда и видимость зависят от погоды.',
    detail: 'Прогноз, время выезда и стоимость',
    photos: [
      { file: 'aurora-lake.jpg', alt: 'Зелёная дуга сияния отражается в озере', caption: 'Северное сияние над Имандрой' },
      { file: 'aurora-sky.jpg', alt: 'Зелёное сияние в небе над тёмным лесом', caption: 'Сияние в окрестностях Имандры' },
      { file: 'aurora-forest.jpg', alt: 'Фиолетовое и зелёное сияние над зимним лесом', caption: 'Сияние над лесом в окрестностях Имандры' }
    ],
    action: 'Уточнить выезд за сиянием'
  },
  custom: {
    label: 'Поездка для своей компании',
    title: 'По вашему маршруту',
    description: 'Расскажите, какие места хотите увидеть: сопки, озеро или окрестности Мончегорска. Виктория подскажет, какие остановки можно связать в одну поездку.',
    detail: 'Места, темп поездки и стоимость',
    photos: [
      { file: 'land-cruiser.jpg', alt: 'Внедорожник у скал на Кольском', caption: 'Land Cruiser в одной из поездок команды' },
      { file: 'kola-drive.jpg', alt: 'Внедорожник на дороге у воды', caption: 'Дорога в тёплый сезон из карточки команды' },
      { file: 'lunch.jpg', alt: 'Тарелка ухи на привале у воды', caption: 'Обед на одном из привалов команды' }
    ],
    action: 'Обсудить свой маршрут'
  }
};

const routeButtons = [...document.querySelectorAll('[data-route]')];
const routeAction = document.querySelector('#route-action');
const routeGallery = document.querySelector('#route-gallery');
const routeImage = document.querySelector('#route-image');
const galleryControls = document.querySelector('#gallery-controls');
const galleryCount = document.querySelector('#gallery-count');
const galleryPosition = document.querySelector('#gallery-position');
const routeCaption = document.querySelector('#route-caption');
const interest = document.querySelector('#interest');
const form = document.querySelector('#trip-form');
const panel = document.querySelector('#message-panel');
const message = document.querySelector('#message');
const copyStatus = document.querySelector('#copy-status');
let activeRoute = 'imandra';
let photoIndex = 0;
let touchStart;

function showPhoto(index) {
  const photos = routes[activeRoute].photos;
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  routeImage.src = 'assets/' + photo.file;
  routeImage.alt = photo.alt;
  routeCaption.textContent = photo.caption + '. Фото «Визит.Имандра»';
  galleryCount.textContent = (photoIndex + 1) + ' / ' + photos.length;
  galleryPosition.textContent = 'Фото ' + (photoIndex + 1) + ' из ' + photos.length + '.';
}

function showRoute(key) {
  const route = routes[key];
  activeRoute = key;
  routeButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.route === key));
  });
  document.querySelector('#route-label').textContent = route.label;
  document.querySelector('#route-title').textContent = route.title;
  document.querySelector('#route-description').textContent = route.description;
  document.querySelector('#route-detail').textContent = route.detail;
  routeGallery.setAttribute('aria-label', 'Фото поездки «' + route.title + '»');
  showPhoto(0);
  routeAction.textContent = route.action;
}

routeButtons.forEach(button => {
  button.addEventListener('click', () => showRoute(button.dataset.route));
});

galleryControls.hidden = false;
galleryControls.querySelectorAll('[data-photo-step]').forEach(button => {
  button.addEventListener('click', () => showPhoto(photoIndex + Number(button.dataset.photoStep)));
});

routeGallery.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});

routeImage.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch' || !event.isPrimary) return;
  touchStart = { x: event.clientX, y: event.clientY };
});

routeImage.addEventListener('pointercancel', () => {
  touchStart = undefined;
});

routeImage.addEventListener('pointerup', event => {
  if (!event.isPrimary || !touchStart) return;
  const dx = event.clientX - touchStart.x;
  const dy = event.clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    showPhoto(photoIndex + (dx < 0 ? 1 : -1));
  }
});

routeAction.addEventListener('click', () => {
  interest.value = activeRoute;
  panel.hidden = true;
});

document.querySelector('[data-booking-interest]').addEventListener('click', event => {
  interest.value = event.currentTarget.dataset.bookingInterest;
  panel.hidden = true;
});

form.addEventListener('input', () => {
  panel.hidden = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const dates = document.querySelector('#dates').value.trim();
  const guests = document.querySelector('#guests').value;
  const wishes = document.querySelector('#wishes').value.trim();
  const route = interest.value ? interest.selectedOptions[0].textContent : 'нужна помощь с выбором маршрута';
  const lines = [
    'Виктория, здравствуйте! Хочу обсудить джип-тур из Мончегорска.',
    'Что интересует: ' + route + '.',
    'Даты: ' + (dates || 'пока гибкие') + '.',
    'Количество гостей: ' + guests + '.'
  ];
  if (wishes) lines.push('Пожелания: ' + wishes);
  if (interest.value === 'overnight') lines.push('Какие варианты ночлега доступны на наши даты?');
  lines.push('Подскажите, пожалуйста, какие варианты есть, сколько стоит поездка и что входит в стоимость?');
  message.value = lines.join('\n');
  document.querySelector('#telegram').href = 'https://t.me/+79212862757?text=' + encodeURIComponent(message.value);
  copyStatus.textContent = '';
  panel.hidden = false;
  message.focus();
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = 'Текст скопирован.';
  } catch {
    message.focus();
    message.select();
    copyStatus.textContent = 'Текст выделен. Скопируйте его через меню браузера.';
  }
});
