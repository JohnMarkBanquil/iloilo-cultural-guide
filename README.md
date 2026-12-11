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

## Change a landmark image

1. Add your image file to `public/images/landmarks/`.
2. Open `src/data/landmarks.js`.
3. Update the matching landmark's `image` value to `/images/landmarks/your-file-name.jpg`.
4. Update `imageAlt` with a short description of the photo.

Example:

```js
image: "/images/landmarks/my-iloilo-photo.jpg",
imageAlt: "A view of the Iloilo landmark",
```

If an image path is left empty, the card automatically uses `public/images/landmarks/placeholder.svg`.

## Deploy

The project is configured for static deployment on Vercel. Import the GitHub repository in Vercel and use the detected Astro build settings.

## Resend contact form

The visitor inquiry form posts to `/api/contact`, which validates submissions server-side and sends email through Resend.

1. Copy `.env.example` to `.env`.
2. Add your Resend API key and verified delivery email.
3. Restart `npm run dev` after changing local environment values.
4. In Vercel, add the same two variables under Project Settings → Environment Variables, then redeploy.

The free Resend test sender can only deliver to the email address associated with the Resend account.
