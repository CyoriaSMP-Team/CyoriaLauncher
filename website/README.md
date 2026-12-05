# CyoriaLauncher Website

Static landing page for the CyoriaLauncher project.

## Local preview

Serve this directory with any static web server. For example:

```bash
cd website
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Cloudflare Pages

Use the `CyoriaSMP-Team/CyoriaLauncher` repository with:

- Production branch: `main`
- Root directory: `website`
- Build command: leave empty
- Build output directory: `.`

The site is static HTML, CSS and JavaScript; it has no build step or runtime API dependency.

The design follows the visual tokens used by the CyoriaSMP main website. Product UI illustrations are CSS concepts and are labelled as non-product screenshots. Platform availability is intentionally shown as in development.
