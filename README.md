# Banding Jawara · Cloud Engineering Portfolio

An independent portfolio project. Open `public/index.html` in a browser to revisit it offline. Keep the HTML, CSS, JavaScript and `assets` folder together. There are no npm dependencies.

For a local HTTP preview, run this from the project directory:

```sh
python3 -m http.server 8780 --bind 127.0.0.1 --directory public
```

Open [the local preview](http://127.0.0.1:8780/).

## Edit the project

- `content.js` contains the experience, case studies, certifications and tools.
- `index.html` contains the homepage, and `about.html` contains the biography.
- `styles.css` and `portfolio.css` define the layout, themes, and typography.
- `app.js` controls theme, navigation, hiring filters, and email drafts.
- `projects.js` and `projects.css` control the project cards, case studies, and technical notes.
- `cloud.js`, `journey.js`, `pipeline.js`, and `about.js` run the visual demos and animations.

The tool strip pauses on hover. Browsers set to reduce motion show a static row of badges. Product marks belong to their respective owners.

The simulations use local browser state. The contact form prepares a mail draft for review in the visitor’s email app.

The layout and cloud visualization adapt [Akuphe Cloud](https://akuphecloud.com/) with permission. The bundled Three.js and Overpass licenses are in `public/vendor/` and `public/assets/`. The case studies, experience, and credentials are Banding’s.

## Deployment

Vercel serves the static site from `public/`. The About page is available at `/about`. Prior work and contact routes still lead to their corresponding sections, and the original CV remains available at its previous address.
