# Anuwaad Dnyaneshwari – web app (reads JSON at run time)

## Folder layout
```
index.html          <- the app (no chapter text inside)
.nojekyll           <- keeps GitHub Pages from processing the files
data/
  Index.json        <- list of CH00..CH18 with "ready": true / false
  CH00.json
  CH01.json         <- add CH02.json, CH03.json ... here
```
The app reads `data/Index.json` first, then loads a chapter file only when the reader opens it.
Chapters with `"ready": false` are shown greyed out.

## Publish on GitHub Pages (free)
1. Sign in at github.com → **New repository** → name it (e.g. `anuwaad-dnyaneshwari`) → **Public** → Create.
2. **Add file → Upload files**. Drag in `index.html`, `.nojekyll` and the whole `data` folder → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. After 1–2 minutes the app is live at `https://<your-user>.github.io/<repo-name>/`.
   Open it on a phone and use "Add to Home Screen" to get an app icon.

## Adding a new chapter later (no rebuild needed)
1. In the repo open `data` → **Add file → Upload files** → upload `CH02.json` → Commit.
2. Open `data/Index.json` → pencil icon → change that chapter's `"ready": false` to `"ready": true` → Commit.
3. Wait a minute or two and reload (pull down / Ctrl+F5 if the old list still shows).
Only set `ready` to `true` after the file is uploaded, otherwise the reader sees a load error.

## Keeping the data in a different place
The data folder is chosen by the `data` address parameter. Default is the `data/` folder next to `index.html`.
- Separate data repo, no app change: open the app as
  `https://<user>.github.io/<app-repo>/?data=https://raw.githubusercontent.com/<user>/<data-repo>/main/data/`
  (raw.githubusercontent.com allows this; its cache can take about 5 minutes to refresh).
- To make a different folder permanent, change the default in `index.html`: search for `'data/'` (one place near the top of the script).
- Any static host that serves JSON with CORS enabled also works (Netlify, Cloudflare Pages, Azure Static Web Apps, your own web server).
- Google Drive, OneDrive and Dropbox share links do **not** work reliably from a web page (blocked or redirected), so avoid them.
- Private GitHub repos cannot be read by the app. Use a public repo.

## Testing on your laptop
Do not double-click `index.html` (browsers block loading JSON from `file://`). Run a tiny server in the folder:
`python -m http.server 8000` and open http://localhost:8000
