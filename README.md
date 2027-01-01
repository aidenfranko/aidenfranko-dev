# aidenfranko.dev

My portfolio as a small interactive 3D island, built with Three.js and vanilla JavaScript.

**Live site:** https://aidenfranko.dev

> Status: early version. The objects are placeholder boxes that I will replace with my own Blender models.

## Features

- Isometric view using an orthographic camera
- Drag to rotate, within limits that keep the text walls behind the scene
- Hover labels and click-to-open objects, using raycasting
- Name and links in plain HTML, outside the canvas

## Built with

JavaScript (ES modules), HTML, CSS, [Three.js](https://threejs.org), [Vite](https://vite.dev), Netlify

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page text and links |
| `src/main.js` | Renderer, camera, controls, interaction |
| `src/objects.js` | Island, walls and clickable objects |
| `src/style.css` | Page styles |
| `public/models/` | 3D models (`.glb`) |
| `netlify.toml` | Deploy settings |

## Roadmap

- [ ] Add real project links
- [ ] Replace placeholders with Blender models
- [ ] Add lighting effects and small animations
- [ ] Respect reduced-motion settings and add visible keyboard focus
- [ ] Add a fallback for browsers without WebGL

## Credits

Interaction idea inspired by [Takuya Matsuyama](https://github.com/craftzdog)'s 3D homepage.
