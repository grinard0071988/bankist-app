'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnLinkTo = document.querySelector('.btn-scroll-to');
const sec1 = document.querySelector('#section--1');
const nav = document.querySelector('.nav');
const navSmoothScroll = document.querySelector('.nav__links');
const tabs = document.querySelectorAll('.operations__tab');
const containerTabs = document.querySelector('.operations__tab-container');
const contentTabs = document.querySelectorAll('.operations__content');

//Modal window
const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

//Creating Element
const header = document.querySelector('.header');
const mSg = document.createElement('div');
mSg.classList.add('.cookie-message');
mSg.style.backgroundColor = '#ddd';
mSg.style.width = '100%';
mSg.style.paddingLeft = '40rem';
mSg.innerHTML =
  'We use cookies to improve our functionality! <button class="btn close--btn">Got it</button>';
//header.prepend(mSg);
header.append(mSg);
//header.append(mSg.cloneNode(true));

//Deleting the cookie button
document.querySelector('.close--btn').addEventListener('click', function () {
  //mSg.remove();
  mSg.parentElement.removeChild(mSg);
});

//Settimeout for the displaying pop message
const popDiv = document.createElement('div');
popDiv.classList.add('.pop-show');
popDiv.innerHTML = 'You are viewing amazing marketing website by SIBA007!';
popDiv.style.fontSize = '2rem';
popDiv.style.backgroundColor = 'greenyellow';
popDiv.style.padding = '3px';
header.prepend(popDiv);
setTimeout(() => {
  popDiv.style.display = 'none';
}, 8000);

document.documentElement.style.setProperty('--color-primary', 'greenyellow');

//Button scrolling smoothen
btnLinkTo.addEventListener('click', function (e) {
  const s1 = sec1.getBoundingClientRect();
  console.log(s1);
  console.log(e.target.getBoundingClientRect());
  console.log('current scroll (X/Y)', window.pageXOffset, window.pageYOffset);
  console.log(
    'height/width viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth
  );
  sec1.scrollIntoView({ behavior: 'smooth' });
});

//Page Navigation smoothen
navSmoothScroll.addEventListener('click', function (e) {
  e.preventDefault();
  // Matching strategy
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

//Tabs functionality for changing contents
containerTabs.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  // Guard clause Return if some conditions match
  if (!clicked) return;
  //Remove active class
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  contentTabs.forEach(c => c.classList.remove('operations__content--active'));
  // Activate tab
  clicked.classList.add('operations__tab--active');
  // Activate content area
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});

//Menu Fade Animation for the navigation
const hoverHandler = function (e) {
  if (e.target.classList.contains('nav__link')) {
    //const link = e.target;
    const siblings = e.target.closest('.nav').querySelectorAll('.nav__link');
    const logo = e.target.closest('.nav').querySelector('img');

    siblings.forEach(el => {
      if (el !== e.target) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};
//Passing "argument" into hover handler
nav.addEventListener('mouseover', hoverHandler.bind(0.5));
nav.addEventListener('mouseout', hoverHandler.bind(1));

/////////////////// Sticky navigation: Intersection Observer API
const stickyHeader = document.querySelector('.header');
const navHeight = nav.getBoundingClientRect().height;

const stickyNav = function (entries) {
  const [entry] = entries;
  // console.log(entry);
  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};
const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
headerObserver.observe(stickyHeader);

//////////////////////////////////////Reveal Section
const sectionsAll = document.querySelectorAll('.section');
const showSections = function (entries, observer) {
  //console.log(entries);
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};
const sectionObserver = new IntersectionObserver(showSections, {
  root: null,
  threshold: 0.15,
});
sectionsAll.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});

///////////////////////////////////////Image loading lowly
const targetImgs = document.querySelectorAll('img[data-src]');
const imgLoader = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  // Replace src with data-src
  entry.target.src = entry.target.dataset.src;

  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
};

const imgObserver = new IntersectionObserver(imgLoader, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

targetImgs.forEach(img => imgObserver.observe(img));

//////////////////////////////////////////Page Slider functionlity
const pageSlider = function () {
  const slides = document.querySelectorAll('.slide');
  const leftBtn = document.querySelector('.slider__btn--left');
  const rightBtn = document.querySelector('.slider__btn--right');
  const containerDot = document.querySelector('.dots');

  let curSlide = 0;
  const maxSlide = curSlide.length;

  //Functions
  const DotsforSlides = function () {
    slides.forEach(function (_, i) {
      containerDot.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };
  const dotActivated = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };
  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };
  //Next and Previous slide Button
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    goToSlide(curSlide);
    dotActivated(curSlide);
  };

  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }
    goToSlide(curSlide);
    dotActivated(curSlide);
  };

  const init = function () {
    goToSlide(0);
    DotsforSlides();

    dotActivated(0);
  };
  init();

  // Event handlers
  rightBtn.addEventListener('click', nextSlide);
  leftBtn.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') prevSlide();
    e.key === 'ArrowRight' && nextSlide();
  });

  containerDot.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      const { slide } = e.target.dataset;
      goToSlide(slide);
      dotActivated(slide);
    }
  });
};
pageSlider();
