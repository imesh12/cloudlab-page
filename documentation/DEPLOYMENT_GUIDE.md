# Publish to GitHub Pages

The production URLs are `https://imesh12.github.io/cloudlab-page/` (Japanese) and `https://imesh12.github.io/cloudlab-page/en/` (English), published from the repository `https://github.com/imesh12/cloudlab-page`. The default Astro `base` is `/cloudlab-page`. Verify the repository owner, name, Pages source, domain and publication authorization before enabling or running deployment.

1. After authorization, place the reviewed portfolio source and `pnpm-lock.yaml` in the intended repository. In repository settings, select **GitHub Actions** as the Pages source.
2. For a different production origin or path, set the `CLOUDLAB_SITE` and `CLOUDLAB_BASE` Actions variables. `CLOUDLAB_SITE` is the origin only. `CLOUDLAB_BASE` starts with a slash and has no trailing slash, for example `/my-portfolio`. For origin-root hosting, use `/`.
3. In **Actions**, manually run **Deploy CloudLab portfolio to GitHub Pages** from the reviewed branch. The workflow installs the frozen lockfile, runs both type checks, builds Astro, uploads `dist/` and deploys the artifact.
4. Verify the Pages environment reports the intended URL. Open both routes, switch languages and confirm the canonical links, sharing image, SVG, stylesheet and script load under the actual base path.

To preview a different configuration in PowerShell:

```powershell
$env:CLOUDLAB_SITE = 'https://example.org'
$env:CLOUDLAB_BASE = '/my-portfolio'
pnpm build
pnpm preview
```

Open the local server URL with the configured prefix. Set `CLOUDLAB_BASE=/` for a root-based preview. A base-path change affects generated links and assets, so use the same base when building and previewing. The repository includes a `.nojekyll` file to preserve Astro’s asset directory on Pages.

The official Astro guide describes [project-site base paths and GitHub Pages settings](https://docs.astro.build/en/guides/deploy/github/).
