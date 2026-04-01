//Criação de uma timeline do Gsap com animações sincronizadas com o scroll

gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    markers: true,
  }
});

// ANIMA A FANTA
tl.to(".fanta", {
    top: '120%',
    left:'0%',
}, "orange");

// ANIMA A LARANJA
tl.to(".laranja-cortada", {
    top: '160%',
    left: '23%',
}, "orange");

tl.to(".laranja", {
    width: '15%',
    top: '160%',
    right: '10%',
}, "orange");

tl.to(".folha", {
    top: '110%',
    rotate: '530deg',
    left: '70%',
}, "orange");

tl.to(".folha2", {
    top: '110%',
    rotate: '530deg',
    left: '0%',
}, "orange");

//CRIANDO OUTRA TIMELINE


gsap.registerPlugin(ScrollTrigger);

const tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "0% 95%",
    end: "20% 50%",
    scrub: true,
    markers: true,
  }
});

tl2.from(
    '.lemon1',
    {
        rotate: '-90deg',
        left: '-100%',
        top: '110%',
    },
    'ca'
);

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg',
        left: '-100%',
        top: '110%',
    },
    'ca'
);

tl2.from(
    '.lemon2',
    {
        rotate: '90deg',
        left: '100%',
        top: '110%',
    },
    'ca'
);

tl2.from(
    '#pepsi',
    {
        rotate: '90deg',
        left: '100%',
        top: '110%',
    },
    'ca'
);


tl2.to(".laranja-cortada", {
    width: '18%',
    left: '40%',
    top: '220%',
}, "ca");


tl2.to(".fanta", {
    width: '33%',
    left: '32%',
    top: '230%',
}, "ca");


