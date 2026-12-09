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

- Account creation and password recovery. Sign-in uses public, local-only demonstration credentials documented below.
- Adding or issuing a real payment card.
- Transfers and bill payments.
- Loan applications, underwriting or credit offers.
- Real savings deposits and withdrawals.
- Live foreign-exchange rates or currency transactions.
- Saving profile changes to a user account.
- Sending support messages to a real support team.

The exchange converter uses fixed example rates. The chat keeps messages in local component state for the current page session. Other financial data displayed in the UI is mock content.

## Local Demo Access

Safest Bank provides a built-in **frontend-only demo account** that allows users to explore the application's protected pages and interface without requiring a backend connection.

### Demo Credentials

| Field | Value |
| --- | --- |
| E-mail | `demo@safestbank.com` |
| Username | `demo` |
| Password | `Safest@2026` |

### Demo Session Behavior

- **Local persistence:** The demo session is stored in the browser's `localStorage`.
- **Session continuity:** Authentication state is preserved across page reloads.
- **Protected routes:** All workspace routes require an active local demo session. Unauthenticated users are automatically redirected to the sign-in page.
- **Sign-out:** Users can terminate the demo session through the **Settings** menu.
- **Session cleanup:** Clearing the browser's site data removes the stored session.

### Security Notice

> **Important:** This demonstration mechanism is intended exclusively for frontend development, interface exploration, and functional testing. It does not implement real authentication or authorization.

Demo credentials are publicly accessible in the frontend source code. The local session can be bypassed by modifying browser storage or application code.

This mechanism does not provide production-grade security and must not be used to protect sensitive information, real financial data, or operational transactions.

A proper backend authentication and authorization system must be implemented before introducing real users or financial operations.

## Security Considerations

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
| Local demonstration sign-in and protected frontend routes | Implemented |
| Real authentication and authorization | Pending |
| Backend security hardening | Pending |
| Real banking and payment integrations | Not implemented |
| Production readiness | Not ready |

## Contribution and next steps

The visual refresh and frontend-only demo access flow are complete. The next engineering phase is to harden the backend, replace demo access with real authentication, connect the forms to validated API workflows, add automated tests and review deployment configuration.

---

Built as a software engineering and fintech UI portfolio project.
