# Source maintenance
- Keep this site a static React application with TanStack hash routing so nested pages work on static hosts without server rewrites.
- Keep media in public/images and resolve it through BASE_URL so standalone and repository-subpath deployments work without hosted asset services.
- Use the language context and shared translation dictionary for visitor-facing text; keep form option values canonical so language changes cannot invalidate applications.
- Place the hero artwork in its own grid column on desktop and normal document flow on mobile so translated text cannot overlap it.
- Limit browser storage to the language preference; applications stay in the visitor’s own email service and are never saved by the website.
