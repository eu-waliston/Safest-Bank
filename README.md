# Safest Bank

A responsive fintech dashboard concept built with **React 18**, **React Router** and **Sass**. Safest Bank explores a modern banking experience for account overview, cards, payments, transfers, savings, financial insights and profile management.

> [!IMPORTANT]
> **Portfolio project / UI prototype.** Safest Bank is not a real banking service. Balances, transactions, profile details, card information, financial metrics and exchange rates are illustrative. The interface does not execute transfers or payments, issue cards, grant loans, or connect to a real customer-support team. Do not enter real banking, card or personal information.

## 2026 redesign

The 2026 interface refresh is complete across the application's 15 existing routes. The redesign keeps the original route structure while introducing a shared visual system and a consistent, responsive fintech experience.

### What's included

- Premium fintech visual language with a purple accent palette, refined typography, cards and responsive layouts.
- Shared workspace layout for the banking sections.
- Light and dark themes with the selected workspace theme saved in browser local storage.
- Redesigned account dashboard with balance visibility control, summary metrics, recent activity and shortcuts.
- Redesigned registration and password-recovery screens.
- Card-management screen and illustrative card preview.
- Dedicated experiences for payments, transfers, savings, loans and currency conversion.
- Financial overview with an illustrative cash-flow chart.
- Profile, privacy and personal-information screens.
- Local, session-only customer-support chat demonstration.
- Updated page metadata and project documentation.

## Application routes

| Route | Screen |
| --- | --- |
| `/` | Sign in |
| `/register` | Create account |
| `/recover` | Password recovery |
| `/account` | Account dashboard |
| `/credit-card` | Card management |
| `/new-card` | Add-card preview |
| `/talk-with-us` | Support chat demo |
| `/privacy` | Privacy and profile details |
| `/edit-privacy-info` | Edit profile information |
| `/savings` | Savings goals |
| `/payments` | Payment categories |
| `/transfer` | Transfer form demo |
| `/loan` | Loan simulator demo |
| `/exchange` | Currency converter demo |
| `/finance` | Financial overview |

## Tech stack

### Frontend

- React 18
- React Router DOM
- Sass / SCSS
- Bootstrap Icons
- Create React App

### Backend

- Node.js
- Express
- MongoDB
- Mongoose

The frontend and backend are separate applications. The current redesign focuses on the frontend experience; it does not imply that every screen is connected to a live backend workflow.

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

### 1. Start the frontend

```bash
cd frontend
npm install
npm start
```

The Create React App development server starts at `http://localhost:3000` by default.

### 2. Start MongoDB

Run a local MongoDB instance or provide a MongoDB connection string that your environment can access.

### 3. Configure and start the backend

Create a `.env` file inside the `backend/` directory:

```env
PORT=3333
DB_URL=mongodb://127.0.0.1:27017/safest-bank
```

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The backend uses Nodemon for local development.

## Prototype boundaries

The current UI is intended to demonstrate layout, navigation and interaction patterns. The following flows are **not connected to production services**:

- Sign-in, account creation and password recovery.
- Adding or issuing a real payment card.
- Transfers and bill payments.
- Loan applications, underwriting or credit offers.
- Real savings deposits and withdrawals.
- Live foreign-exchange rates or currency transactions.
- Saving profile changes to a user account.
- Sending support messages to a real support team.

The exchange converter uses fixed example rates. The chat keeps messages in local component state for the current page session. Other financial data displayed in the UI is mock content.

## Security considerations

The existing backend requires a dedicated security implementation before it can handle real users or financial information. At minimum, that work must include:

- Secure password hashing and credential verification.
- Authentication, authorization and protected user-specific routes.
- Input validation and safe error handling.
- Removal of public endpoints that expose user records.
- Security headers, restrictive CORS and request protections.
- Secrets and environment-variable management.
- Automated tests and a security review.

**Do not deploy this prototype as a real banking product.** A production financial service also requires appropriate regulatory, privacy, compliance and provider-integration work.

## Development status

| Area | Status |
| --- | --- |
| 2026 frontend visual redesign | Complete |
| Existing route structure | Preserved |
| Shared workspace and navigation | Implemented |
| Light/dark workspace theme | Implemented |
| Real authentication and authorization | Pending |
| Backend security hardening | Pending |
| Real banking and payment integrations | Not implemented |
| Production readiness | Not ready |

## Contribution and next steps

The visual refresh is complete. The next engineering phase is to harden the backend, implement real authentication, connect the forms to validated API workflows, add automated tests and review deployment configuration.

---

Built as a software engineering and fintech UI portfolio project.
