# MS Stable — activation checklist

- Use a confirmed isolated Supabase project. Do not apply to Optimus or Horsebidder.
- Review/apply ms_stable_app.sql then ms_stable_horse_cards.sql. Existing deployments of the earlier base schema also need the horse-card extension.
- Configure matching public URL and publishable key on mobile and web; keep MS_STABLE_SERVICE_ROLE_KEY server-only. MS_STABLE_ADMIN_ENABLED=true only after the project is confirmed and the MS Webdesign administrator login has been verified.
- /admin/stable creates companies, toggles modules, and assigns/revokes membership for existing, email-confirmed Stable Auth UUIDs. It does not create authentication users, send invitations or modify subscriptions. Disabling a widget hides its records without deleting them.
- Verify two distinct company accounts, a viewer, a revoked membership and a disabled module, including direct API reads and writes. Verify desktop and mobile edits against the same horse record.
- Photo upload requires a private storage bucket and policies; it is not implemented in the horse-card update.
- Horse-card history shows the records loaded in the workspace (currently capped at 300), not an exhaustive audit log.
