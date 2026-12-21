# Banding Jawara · Cloud Engineering Portfolio

An independent portfolio project. Open `public/index.html` in a browser to revisit it offline. Keep the HTML, CSS, JavaScript and `assets` folder together. There are no npm dependencies.

For a local HTTP preview, run this from the project directory:

```sh
python3 -m http.server 8780 --bind 127.0.0.1 --directory public
```

Open [the local preview](http://127.0.0.1:8780/).

## Edit the project

- `content.js` contains the experience, case studies, certifications and tools.
- `index.html` contains the introduction, About section and page structure.
- `styles.css` defines the color themes, layout and typography.
- `app.js` controls the filters, case studies, guides, email drafts and release-pipeline demo.
- `cloud.js` renders the original cloud diagram and its in-browser simulation.

The tool strip cycles through bundled [Devicon](https://devicon.dev/) logos. Pause it using its motion button or hover over it. Browsers set to reduce motion show a static row of badges. Product marks belong to their respective owners; the Devicon license and source are included in the logo folder.

The simulations use local browser state. The contact form prepares a mail draft for review in the visitor’s email app. The included original résumé contains its original contact details. Review the content and remove the preview’s noindex directive before choosing to publish this project.

The layout and interaction ideas were informed by [Akuphe Cloud](https://akuphecloud.com/). Projects and credentials come from Banding’s CV. Case studies describe employer work at a high level. The project includes no third-party testimonials, project repositories or donation links.

## Deployment

Vercel serves the static site from `public/` on the existing portfolio project. Prior page routes redirect to the corresponding sections, and the original CV remains available at its previous address.
