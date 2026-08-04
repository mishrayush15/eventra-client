# Eventra Client

Eventra is an event management application with a complete multi-screen UI, interactive event flows, and a native desktop wrapper.

## Tech Stack

- React + TypeScript + Vite
- Electron (desktop app runtime)
- Electron Builder (Windows installer build)

## Run Commands

- `npm install` installs dependencies
- `npm run dev` starts the web app in browser mode
- `npm run desktop:dev` starts Vite and launches Eventra as a desktop app
- `npm run build` creates production web build in `dist/`
- `npm run desktop:build` creates a Windows desktop installer in `release/`
- `npm run lint` runs ESLint checks

## Desktop App Files

- `electron/main.cjs` Electron main process and BrowserWindow config
- `electron/preload.cjs` safe bridge for renderer access

## Notes

- Desktop mode defaults to a large window and uses responsive desktop layout styles.
- If port `5173` is busy, stop the running process and retry `npm run desktop:dev`.
