# DoorKnob SCMS — Sales Caller Management System

Production-ready Next.js 14 MVP. Full instructions in the file.

## Quick Start
1. `cp .env.example .env.local` — fill in Firebase config
2. Update admin emails in `lib/constants.ts`
3. `firebase deploy --only firestore` — deploy rules + indexes
4. `firebase deploy --only functions` — deploy Cloud Functions
5. `npm run dev` — start development server

See README for full setup, business logic, and deployment guide.
# dkcms
