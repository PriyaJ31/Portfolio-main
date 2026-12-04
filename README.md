# Priyanka Jawalkar · Portfolio

My personal portfolio: experience, skills, projects and publications in a pastel, single-page React site.

**Live site:** https://PriyaJ31.github.io/Portfolio-main

[![Screenshot of the portfolio home screen](docs/preview.png)](https://PriyaJ31.github.io/Portfolio-main)

## Features

- **Experience and education** on a timeline that lights up as you scroll
- **Skills** grouped by category
- **Projects and publications** in swipeable tabs, with links to GitHub and IEEE
- **A little magic:** a typed, shimmering greeting, a floating illustration, falling petals and a sparkle trail behind the mouse
- **Responsive** layouts for phones, tablets and desktops
- **Reduced motion:** the decorative animations switch off for visitors who ask their device for less motion

## Built with

- [React](https://react.dev) (Create React App)
- [React Bootstrap](https://react-bootstrap.github.io) and [Bootstrap Icons](https://icons.getbootstrap.com)
- [Animate.css](https://animate.style) and hand-written CSS and canvas effects
- [Poppins](https://fontsource.org/fonts/poppins), bundled with the site
- [GitHub Pages](https://pages.github.com) for hosting

## Run it locally

You need [Node.js](https://nodejs.org) and npm.

```bash
git clone https://github.com/PriyaJ31/Portfolio-main.git
cd Portfolio-main
npm install
npm start
```

Then open http://localhost:3000/Portfolio-main.

| Command | What it does |
|---|---|
| `npm start` | Starts the development server with live reload |
| `npm test` | Runs the tests |
| `npm run build` | Creates a production build in `build/` |
| `npm run deploy` | Builds the site and publishes it to the `gh-pages` branch |

## Update the content

| To change | Edit |
|---|---|
| Intro text | `src/assets/texts/About.js` |
| Greeting and job title | `src/components/Banner.js` |
| Work experience | `src/assets/texts/Experience.js` |
| Skills | `src/assets/texts/skill.js` |
| Projects and publications | `src/assets/texts/ProjectPublications.js` |
| Education | `src/components/Education.js` |
| Contact links | `src/components/Contact.js` |
| Resume | Replace `public/PriyankaJawalkar_Resume.pdf` |

## Project structure

```
public/            Page template, icons and resume
src/
  assets/          Images and content files
  components/      One component per section
    effects/       Decorative animations
  styles/          Stylesheets
```

## Publish changes

```bash
git push origin main
npm run deploy
```

## Credits

Several skill icons come from [Devicon](https://devicon.dev) (MIT licence). Company and university logos belong to their owners.

## Connect

[LinkedIn](https://www.linkedin.com/in/priyanka-jawalkar20/) · [GitHub](https://github.com/PriyaJ31)
