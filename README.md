# @anshikabansal847/pocket-ui

Shared React components for Pocket HRMS apps (Next.js App Router), hosted on GitHub Packages.

| Export | What |
|---|---|
| `@pocket/ui` | `AppFrame` (layout skeleton), `Card`, `Badge`, `Stat`, `ZoneTabs`, sample data, types |
| `@pocket/ui/server` | `getSession()` (reads the `pocket_role` cookie) |
| `@pocket/ui/data` | `USERS` and other sample data |

The header, sidebar, menu and CSS are **not** in this package. `AppFrame` fetches them
at runtime from the shell (`SHELL_URL`, default `http://localhost:3000`), which reads
them from GitHub Pages. Changing those needs no new package version.

## Install in a project

1. Create a GitHub token (classic) with `read:packages`.
2. Add `.npmrc` to the project root:
   ```
   @anshikabansal847:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```
3. Set the token, then install under the short name `@pocket/ui`:
   ```bash
   # PowerShell: $env:GITHUB_TOKEN = "ghp_..."
   npm i @pocket/ui@npm:@anshikabansal847/pocket-ui
   ```
4. In `next.config.ts`: `transpilePackages: ['@pocket/ui', '@anshikabansal847/pocket-ui']`
   (the package ships TypeScript source).

## Release a new version

```bash
npm version patch          # 1.0.0 -> 1.0.1, commits and tags v1.0.1
git push --follow-tags     # the "Publish package" workflow runs npm publish
```
Then in each app: `npm update @pocket/ui`, `npm run build`, redeploy.
