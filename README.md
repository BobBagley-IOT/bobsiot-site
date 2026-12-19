# bobsiot.com — project portfolio

## Adding a project
Open `projects.js`, copy one `{ ... }` block, paste it at the top of the list, and edit the text.
Screenshots go in an `images/` folder (e.g. `image: "images/my-app.png"`).
Your name, tagline, about text, email and GitHub link are at the bottom of the same file.

## Putting it online for free (GitHub Pages)
1. Make a free account at github.com.
2. Create a new **public** repository (any name, e.g. `bobsiot-site`).
3. Click **Add file → Upload files** and drag in: `index.html`, `styles.css`, `app.js`, `projects.js`, `CNAME` (and `images/` if you have one). Commit.
4. In the repo: **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
5. Under **Custom domain** it should already show `bobsiot.com` (from the CNAME file).

## Pointing bobsiot.com at it (GoDaddy)
GoDaddy dashboard → **Domain → bobsiot.com → DNS**:

1. Delete the existing `A` record for `@` (GoDaddy's "Parked"/coming-soon page).
2. Add four `A` records, Name `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Edit the `CNAME` record for `www` so it points to `YOURUSERNAME.github.io`.

DNS takes from a few minutes up to a few hours. Then go back to **Settings → Pages** and tick **Enforce HTTPS**.

You do not need GoDaddy's paid Website Builder or hosting for any of this.

## Updating later
Edit `projects.js` on GitHub (pencil icon) → Commit. The site updates in about a minute.
