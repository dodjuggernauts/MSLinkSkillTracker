# MapleStory Link Skill Tracker

A static browser tracker for MapleStory link skills. It lets you save characters, update their levels, sort the roster, and import/export your data as JSON.

## Use Locally

Open `index.html` in a browser.

Your roster is stored in that browser's localStorage. Use `Export` before switching computers, browsers, clearing site data, or changing domains.

## Publish With GitHub Pages

1. Create a new GitHub repository.
2. Upload these files to the repository root:
   - `.nojekyll`
   - `README.md`
   - `index.html`
   - `styles.css`
   - `app.js`
3. In GitHub, open the repository's `Settings`.
4. Go to `Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Select the `main` branch and the `/ (root)` folder.
7. Save.

GitHub Pages will publish the app at:

```text
https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

If the repository is named `YOUR-GITHUB-USERNAME.github.io`, the app will publish at:

```text
https://YOUR-GITHUB-USERNAME.github.io/
```

## Move Data Between Browsers

1. On the old browser, click `Export`.
2. Save the downloaded JSON file somewhere safe.
3. Open the GitHub Pages version in the new browser.
4. Click `Import` and select the JSON file.
5. Choose whether to replace or merge the current roster.

