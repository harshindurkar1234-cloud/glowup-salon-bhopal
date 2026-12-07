# GlowUp Salon

The Vercel project builds the photo gallery, service menu, and haircut guide from this repository. Appointment links open the existing GlowUp calendar so availability and reservations stay on one schedule.

`npm install` and `npm run preview:build` write a local copy to `.vercel/output/static`.

The Vercel project uses Standard Protection with Vercel Authentication. The build shows a private notice until `GLOWUP_PROTECTED_DEPLOYMENT=1` is set. Once enabled, the production alias forwards to the generated deployment URL covered by Standard Protection.
