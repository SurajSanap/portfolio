# Suraj Sanap Portfolio

A React portfolio for Suraj Sanap’s software engineering experience, machine learning projects, skills, and education. It includes a filterable project gallery, a visual Project Atlas, and an EmailJS contact form.

[View the live portfolio](https://surajsanap.github.io/portfolio/)

## Run locally

Install Node.js, npm, and Git, then run these commands from the project folder. The examples use `npm.cmd` for Windows PowerShell. In Command Prompt, macOS, or Linux, you can use `npm` instead.

```powershell
npm.cmd ci
npm.cmd start
```

Open [http://localhost:3000/portfolio](http://localhost:3000/portfolio). If port 3000 is busy, use the URL printed in the terminal.

| Command | What it does |
| --- | --- |
| `npm.cmd ci` | Installs the dependencies from `package-lock.json`. |
| `npm.cmd start` | Starts the development server with live updates. |
| `npm.cmd test -- --watchAll=false --runInBand` | Runs the test suite once. |
| `npm.cmd run build` | Creates a production build in `build/`. |
| `npm.cmd run deploy` | Rebuilds the current checkout and publishes `build/` to the `gh-pages` branch. |

## Publish to GitHub Pages

The live site uses **Deploy from a branch**, with **`gh-pages`** and **`/ (root)`** selected in [Settings → Pages](https://github.com/SurajSanap/portfolio/settings/pages). To publish a change, run the deploy command from the checkout that contains the version you want live.

```powershell
npm.cmd run deploy
```

The `predeploy` script runs the production build automatically. After the command succeeds, check the [Pages deployment in Actions](https://github.com/SurajSanap/portfolio/actions). GitHub Pages can take up to 10 minutes to publish. Once it succeeds, open the [live site](https://surajsanap.github.io/portfolio/) and press **Ctrl+F5** if your browser still shows an older build. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Explore the portfolio

- **Selected work** has category filters, a grid, and an interactive Atlas. Choose a project to open its details.
- Open **Quick search** from the header or press **Ctrl+K** or **⌘+K** to find sections and projects.
- **Themes** switches between **Default**, **Doomsday**, **Infinity War**, and **Endgame**. Select the active cinematic theme again to replay it.
- **Infinity War** dissolves the page into dust over the active theme’s background. Press **Esc** at any point or choose **Restore Portfolio** after the two-second blank hold.
- **Mute effects** in the Themes menu controls scene audio. The header’s **Motion effects** button pauses animations. The site also respects your device’s reduced-motion preference.

## Update content or effects

| File or folder | What to edit |
| --- | --- |
| [src/data/constants.js](src/data/constants.js) | Bio, résumé link, skills, experience, education, and projects |
| [src/utils/Themes.js](src/utils/Themes.js) | Theme names, palettes, and descriptions |
| [src/components/ThemeTransition/index.js](src/components/ThemeTransition/index.js) | Timing for each cinematic scene |
| [src/data/sounds/](src/data/sounds) | MP3s for the cinematic themes |
| [src/components/ThemeTransition/themeClips.js](src/components/ThemeTransition/themeClips.js) | Which MP3 plays for each scene and its playback volume |

## Contact form

The contact form sends through EmailJS. To use a different EmailJS configuration, set `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, and `REACT_APP_EMAILJS_PUBLIC_KEY` in `.env.local`, then restart the dev server or rebuild.

Set the recipient in the EmailJS template and use `from_name`, `from_email`, `subject`, and `message` as its variables. If you use an origin allowlist, include the deployed origin `https://surajsanap.github.io` and the origin of your local preview, including its port. [EmailJS template setup](https://www.emailjs.com/docs/user-guide/creating-email-templates/) [EmailJS allowlist](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/)

If the provider rejects a submission, the form keeps the message and offers **Open in email app** with the subject and body filled in.
