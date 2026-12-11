# Iloilo Cultural Guide

A multi-page cultural heritage, tourism, and festival guide for Iloilo City, built with Astro, Tailwind CSS v4, and GSAP.

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — six heritage sites and landmarks
- `/festivals` — four annual celebrations and visitor etiquette
- `/visit` — practical travel information and an accessible inquiry form

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

## Features

- Content arrays in `src/data/`
- Reusable layout, navigation, section, card, and form components
- Persistent light/dark theme with `localStorage`
- GSAP page reveals, scroll-triggered animations, scrub progress, and reduced-motion support
- Responsive navigation and semantic HTML

## Deploy

The project is configured for static deployment on Vercel. Import the GitHub repository in Vercel and use the detected Astro build settings.
