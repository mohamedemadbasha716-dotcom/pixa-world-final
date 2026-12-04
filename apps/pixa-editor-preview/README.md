# Click-to-edit preview (owner-only editor)

These are the files that differ from the main app tree for the click-to-edit preview
deployed at pixa-world-editor.vercel.app. They are stored here as a delta, not a full app.

To rebuild the preview: copy the main app source, then copy this directory's src/ over it.

- src/lib/cms/cms.tsx: CmsProvider, T, CmsImg, useCmsColor. Owner client built from an
  access token handed over in the URL hash by the admin, kept in sessionStorage, no touch to
  the app's cookie session.
- src/app/page.tsx, src/app/books/page.tsx: the two tagged screens (home, books).
- src/app/layout.tsx: wraps the app in CmsProvider.

Data lives in the cms_kv / cms_lessons / cms_history tables (see apps/pixa-admin/sql).
