# djkayne.com

David Kayne's portfolio: four pages built with Astro and TypeScript, where each project is an interactive architecture drawing. It's hosted on AWS S3 + CloudFront and deployed by GitHub Actions.

## Editing the site

1. Make the change locally with Claude Code, Codex, Hermes or by hand. `AGENTS.md` tells agents where everything lives and what the rules are.
2. Commit it on a branch and open a pull request. The **Check** workflow type-checks and builds it.
3. Merge to `main`. The **Deploy** workflow publishes it to https://djkayne.com in a few minutes.

Small edits can go straight to `main` if you prefer. The deploy runs the same checks first.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321, with a banner listing any placeholders
npm run check    # type-check
npm run build    # static site in dist/
npm run preview  # serve the production build
```

## Still open

- `src/components/ScriptedChat.astro`: the ATLAS chat is placeholder dialogue. Replace it with an exchange you're happy to show.
- `src/config/site.ts` → `showConsultingNote`: set it to `true` to show the Pittsburgh consulting line.
- `src/content/projects/site-deploy.md` is `draft: true`. Publish it once the site is live and the sheet matches what was built.

## Infrastructure

The AWS setup is Terraform in `infra/`. See `infra/README.md` for the one-time setup and for connecting GitHub to AWS.
