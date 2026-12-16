# MS Stable desktop preview

An Electron desktop client for the same hosted workspace as the browser and the same Supabase company/horse/module tables as mobile. It uses a restricted HTTPS window, with Node integration disabled and sandboxing enabled. It requires internet; it is not an offline database. No API credentials are bundled.

Run locally with Node and npm: `cd desktop && npm install && npm start`. Package on the target operating system with `npm run dist`. The GitHub Actions workflow produces unsigned macOS ZIP and Windows installer test artifacts, if the build succeeds. These are previews, not signed public releases. Review the dependency lockfile, sign/notarize macOS and sign Windows before distributing to customers. The website must be deployed at https://www.mswebdesign.be/stable first. Business login needs the same verified Supabase app project as mobile. Demo mode is independent of the database.
