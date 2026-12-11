import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mm = gsap.matchMedia();

document.documentElement.classList.add('motion-ready');

mm.add(
  {
    reducedMotion: '(prefers-reduced-motion: reduce)',
    motionAllowed: '(prefers-reduced-motion: no-preference)',
  },
  (context) => {
    const { reducedMotion: isReduced } = context.conditions;
    if (isReduced || reducedMotion) {
      document.documentElement.classList.remove('motion-ready');
      return;
    }

    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
        },
      });
    }

    const homeHero = document.querySelector('.home-hero');
    if (homeHero) {
      gsap.from('.home-hero-eyebrow, .home-hero-title, .home-hero-copy, .home-hero-actions', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });
      gsap.to('.hero-orbit', {
        rotation: 360,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });
    }

    const pageHeader = document.querySelector('.page-header');
    if (pageHeader) {
      gsap.from('.page-header-eyebrow, .page-header-title, .page-header-intro', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      });
    });
  },
);
