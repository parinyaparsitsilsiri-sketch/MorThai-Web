# MorThai Web

Web version of MorThai - Thai Traditional Medicine Clinic Management System.

## Tech Stack
- **Frontend**: SvelteKit 5 + Svelte 5 (runes) + Tailwind CSS 4
- **Backend**: Node.js + Express + better-sqlite3
- **QR Code**: qrcode library

## Setup

### Frontend
```bash
cd morthai-web
npm install
npm run dev
```

### Backend
```bash
cd morthai-web/backend
npm install
npm start
```

Backend runs on port 3000, frontend on port 5173 (dev).

## Features
- Patient management
- Visit/OPD notes
- Appointments
- Billing/Receipts
- Medicine labels (Thai/English)
- Prescriptions
- Drug inventory
- Certificates
- HR management
- KPI Dashboard
- Payroll
- QR Code integration (all pages)

## Deployment
- Frontend: `npm run build` → deploy to any static host
- Backend: Deploy Node.js server with SQLite database

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.0 create --template minimal --types ts --no-install morthai-web
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
