# গ্রামের শিক্ষা (web app)

Installable, offline-first learning app for classes 6 to 10. React 19, Vite 7, Tailwind 4. Needs Node 20.19 or newer.

```
npm ci
npm run dev           # expects the API at VITE_API_URL
npm run build         # output in dist/
npm test              # download and sync engine
npm run build:e2e && npm run test:e2e   # real Chrome, with the backend in ../backend
```

To try it without Firebase: run `npm run dev:local` in the backend, then create `.env.local` here with
`VITE_API_URL=http://localhost:5000` and `VITE_DEV_LOGIN=true`, and run `npm run dev`. The service worker only exists in built versions.

- `src/lib`: downloads, sync, on-device database, login, API access
- `src/ui`: shared components and the page frame
- `src/pages`: screens. Files named `admin` and `teacher` are not stored on students' phones.

Lesson text supports `## heading`, `- list`, `> highlight` and `**bold**`.
