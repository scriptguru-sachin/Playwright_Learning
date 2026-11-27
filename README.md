# Northstar Workspace

A polished, responsive starter project featuring sign-up, sign-in, a protected dashboard experience, and Playwright end-to-end tests.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page takes you to sign in; new users can create an account from there.

## End-to-end tests

Install the Playwright browser once, then run the test suite:

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright configuration starts the development server automatically. Tests cover account creation, password confirmation, duplicate email handling, sign-in, sign-out, and dashboard access without a session.

## Demo authentication note

This project is a front-end learning demo. Accounts and the current session are stored in the browser's local storage, and demo passwords are not protected. Do not use this authentication flow or real credentials in production. A production app should authenticate on the server and use a trusted identity provider or securely managed sessions.
