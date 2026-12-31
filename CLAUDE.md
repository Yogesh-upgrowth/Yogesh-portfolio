# Deployment rules

- Deploy only to production: run `vercel --prod`. Never run `vercel` or `vercel deploy` without `--prod`, because that creates a preview deployment.
- Vercel's Ignored Build Step skips Git builds for every branch except `main`, so pushing a `claude/*` or other branch does not create a preview. Do not work around this.
- Do not deploy twice for one change. A push to `main` already triggers a production build through the Git integration, so after pushing to `main`, do not also run `vercel --prod`. Use one path or the other.
- Do not create preview deployments in any other way (deploy hooks, `vercel deploy --target=preview`, and so on).
