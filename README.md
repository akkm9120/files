# GitHub Portfolio (static)

This is a minimal static portfolio website that loads your GitHub profile and repositories and displays them in a neat page.

How to use
1. Create a new GitHub repository named `your-username.github.io` (for user pages) or any repo for Project Pages.
2. Copy the files in this repo (index.html, styles.css, script.js, README.md) into the repository root.
3. Edit `script.js`:
   - Set USERNAME to your GitHub username (default: "akkm9120").
   - Update the `skills` array and the contact links in index.html or script.js.
4. Commit and push.
5. If you used `your-username.github.io`, the site will be available at `https://your-username.github.io` after a few minutes.
   If you used a repository, enable GitHub Pages in repo Settings > Pages and choose the branch (main) and folder (root).

Customization ideas
- Replace placeholder LinkedIn/resume/email links.
- Add a Projects "filters" control (by language or tag).
- Replace styling with your preferred theme or framework.
- Add a static About section and a downloadable resume PDF.

Notes
- The site fetches data from the GitHub REST API; heavy traffic may hit rate limits for unauthenticated requests.
- For private repos or higher rate limits, add a small server-side proxy or use a GitHub personal access token (not recommended client-side).

License
MIT — feel free to adapt it for your CV and portfolio.