# Safest Bank

A modern banking dashboard concept built with React. Safest Bank explores a clean fintech experience for account overview, cards, transfers, payments, savings, financial insights and account preferences.

> **Project status:** this repository is a portfolio/demo project. Balances, transactions, profiles, exchange rates and card details shown in the interface are illustrative. Banking operations, identity verification and account authentication are not connected to a production financial service. Do not enter real banking or payment data.

## Experience

- Responsive sign-in, registration and password-recovery screens.
- Account dashboard with balance visibility controls and transaction summaries.
- Card management and a card registration preview.
- Dedicated screens for payments, transfers, savings, loans and currency conversion.
- Financial overview with illustrative cash-flow visualization.
- Profile, privacy and account-preference screens.
- Shared navigation, consistent component styling and light/dark themes across the authenticated workspace.
- Portuguese (Brazil) interface and responsive layouts.

## Tech stack

**Frontend**
- React 18
- React Router
- Sass / SCSS
- Bootstrap Icons

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose

The current frontend uses Create React App scripts. The backend is a separate Express application.

## Project structure

```text
Safest-Bank/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── bank-functions/
│       │   ├── layout/
│       │   └── menus/
│       ├── pages/
│       ├── routes/
│       └── utilities/
└── backend/
    ├── src/
    │   ├── config/
    │   ├── models/
    │   └── routes/
    └── Api.js
```

## Run locally

### Frontend

```bash
cd frontend
npm install
npm start
```

The development server runs on the Create React App default port, 3000, unless configured otherwise.

### Backend

Create a .env file inside backend/:

```env
PORT=3333
DB_URL=mongodb://127.0.0.1:27017/safest-bank
```

Then run:

```bash
cd backend
npm install
npm run dev
```

Make sure MongoDB is available at the configured connection URL.

## Important implementation notes

- UI actions that would move money, process payments, issue cards, create loans or update personal records are currently demonstration interactions only.
- The currency converter uses fixed illustrative values and is not a live exchange-rate service.
- The support chat is local to the current browser session and is not connected to a support team.
- The backend still requires a dedicated security and authentication pass before any real user or financial data can be handled. This includes password hashing, authorization, input validation, restricted user-data access, security headers and production CORS configuration.
- Never deploy this prototype as a real banking product without a complete security review, appropriate compliance work and integrations with regulated financial providers.

## Development

The 2026 interface refresh is maintained on the feature/safest-bank-2026-redesign branch. The redesign preserves the existing route structure while introducing a shared workspace layout and consistent visual language.

---

Built as a software engineering and fintech UI portfolio project.
