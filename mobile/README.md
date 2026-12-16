# MS Stable — native app starter

One iOS and Android application for all equestrian companies. The web configurator requests modules; it does not grant access or create companies automatically. Core horse records and overview are always included. Eight optional modules provide simple dated items, horse association and completion; they are not yet full veterinary, feed or workforce systems.

## Run locally
Use Node 22.13+ and the current Expo blank TypeScript template. Run `bash mobile/bootstrap.sh` from the repository. This creates a separate native project in mobile/native and resolves compatible dependencies with Expo. Check the generated lockfile and test with Expo Go or a development build. The native source and app configuration are committed; the generated dependencies/build are not. No binaries or store submissions have been made.

## Tenant isolation
Use a dedicated MS Stable Supabase project or a confirmed isolated MS Webdesign backend, not Optimus or Horsebidder by assumption. Review and apply `supabase/ms_stable_app.sql`. Configure only the public URL and publishable key in mobile/native/.env. Never ship service-role keys. Provision companies, memberships, and purchased modules with a trusted server/admin workflow. Employees sign in with their own account; memberships determine their allowed company or companies. Horses are always company-specific. Optional records require both membership and an active module. Viewers cannot write. There are no client-side grants for company membership or module activation. Manual provisioning is required at this stage; the web booking request does not activate anything.

## Before publishing
Verify email confirmation, recovery, account management/deletion, permission policies and session expiry. Test two distinct companies, a viewer, a member without a module and a user without membership; verify cross-company inserts, updates and reads fail. Test app startup without internet and no-config demo. Validate basic features, Android and iOS, accessibility, privacy disclosures, support URL, icons/screenshots and store billing rules for the final B2B model. Configure Expo signing accounts and register the bundle/package identifiers before building with Expo Build/EAS. Run preview builds first; submit only after approval. No actual App Store / Google Play links exist yet. Keep website and native build workflows separate.

## Demo restrictions
All eight optional modules plus horses are visible. Start with one fictional horse and one example per module; add at most one additional horse and one additional item per module per demo session. Web demo stores limits locally until reset. Native demo resets when closed. No live data is used. The Android CI job attempts a locally signed, standalone test APK with no production credentials. It is not a Play Store release. Inspect the Actions job and its artifact before sharing; iOS still needs a separate build/signing environment.

## Desktop / browser
The /stable route implements the same company, horse, module and record schema with a desktop workspace and limited demo. Configure NEXT_PUBLIC_MS_STABLE_SUPABASE_URL and NEXT_PUBLIC_MS_STABLE_SUPABASE_PUBLISHABLE_KEY to the **same confirmed app project** as the Expo public variables. The website client database is deliberately not reused by default. Desktop clients use the hosted HTTPS route and need internet. No live database migration is applied by this commit.

## FLOW product structure
The current application is branded FLOW. Horses is the core. Planning groups riders/training and walker/turnout; Health groups vet/treatment notes, vaccinations/deworming and farrier. The app preserves existing database module keys and company permissions. Old staff/task/feed records are not deleted, but are no longer surfaced in the FLOW product. Horse cards currently use designed placeholders, not actual photos. Existing identifiers and environment variables are retained for continuity. Desktop uses the same hosted workspace; preview packages are not store releases.
