// const {gsap} = require('gsap');
const title = document.querySelector('.target h1');
const CustomText = title.textContent
  .split('')
  .map(e => `<span>${e}</span>`)
  .join('');
title.innerHTML = CustomText;
const tl = gsap.timeline();
tl.from('#col-1,#col-3,#col-5', {y: '200%', ease: 'circ', duration: 1.5}, 0);
tl.from('#col-2,#col-4', {y: '-200%', ease: 'circ', duration: 1.5}, 0);

tl.from(
  '#col-1 img',
  {
    y: '600%',
    duration: 1,
    ease: 'circ.out',
    stagger: 0.5
  },
  0
);

tl.from(
  '#col-3 img',
  {
    y: '600%',
    duration: 1,
    ease: 'circ.out',
    stagger: 0.5
  },
  0
);

tl.from(
  '#col-5 img',
  {
    y: '600%',
    duration: 1,
    ease: 'circ.out',
    stagger: 0.5
  },
  0
);

tl.from(
  '#col-2 img',
  {
    y: '-600%',
    duration: 1,
    ease: 'circ.out',
    stagger: -0.5
  },
  0
);

tl.from(
  '#col-4 img',
  {
    y: '-600%',
    duration: 1,
    ease: 'circ.out',
    stagger: -0.5
  },
  0
);
tl.to(
  '.container',
  {
    scale: 5.5,
    duration: 2,
    ease: 'power4.in'
  },
  '-=1.2'
);

tl.from('.target div h3', {
  opacity: 0,
  y: -20,
  delay: -0.2,
  duration: 0.6
});
tl.from('.target div nav ul li', {
  opacity: 0,
  y: -20,
  duration: 0.6,
  stagger: {
    each: 0.2
  }
});
tl.from('.target h1 span', {
  height: 0,
  y: 10,
  opacity: 0,
  duration: 0.5,
  stagger: 0.03
});
