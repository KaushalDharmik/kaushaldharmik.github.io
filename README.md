# Kaushal Dharmik Portfolio

A one-page AI/ML portfolio built with HTML, CSS and JavaScript. No build step.

## Preview

Run `python -m http.server -d docs 8000` from the repository root and open [localhost:8000](http://localhost:8000/).

## Publish

Push to `main`. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, then save. Keep `docs/.nojekyll` and use relative paths for local assets.

## Launch checklist

- [ ] Add `docs/assets/resume.pdf`. Set the résumé path, email, GitHub, LinkedIn and all project Code and Demo links in `docs/main.js`.
- [ ] Replace `TODO_ACCESS_KEY` with the public Web3Forms key. Test delivery and the error email. Sending is disabled until configured.
- [ ] Confirm languages and the status, contributions and results for DocuMindAI and CrowdFlow. Replace the three project illustrations with screenshots and add alt text.
- [ ] Once the published address is confirmed, set the canonical URL, `og:url` and absolute `og:image`. Check the social preview, nested 404 links and Lighthouse on the live site.
