# Inventory Management System

A full-stack, multi-business inventory management application for managing products, stock, suppliers, purchases, sales, customers, and business-level access. It includes role-based permissions, inventory analytics, stock alerts, and a subscription-trial onboarding flow.

**Live application:** [inventorymanagers.netlify.app](https://inventorymanagers.netlify.app)  
**Backend API:** [inventory-management-h30c.onrender.com](https://inventory-management-h30c.onrender.com/api/health)  
**API reference:** [docs/API.md](docs/API.md)

> The application is deployed, but payment gateway integration is not connected. Selecting a plan currently starts a free trial; it does not charge a customer.

## Features

- **Authentication and access control:** email/password and optional Google sign-in, JWT authentication, password hashing, and server-enforced permissions for Admin, Manager, and Staff roles.
- **Business onboarding:** create a business account, enter business details, select a plan and billing cycle, and resume saved onboarding progress.
- **Product and inventory management:** create, view, update, and delete products; search and filter inventory; adjust stock; track stock movements; and import/export product data using CSV.
- **Category and supplier management:** maintain product categories and supplier records.
- **Purchases and sales:** manage purchase orders, receive stock, record sales, generate invoices, and restore stock when an eligible sale is cancelled.
- **Customer management:** maintain customer records and associate them with sales.
- **Dashboard and analytics:** view inventory summaries, stock value, sales and purchase analytics, supplier/category reports, and profit reports.
- **Stock alerts and notifications:** track low-stock alerts and role-scoped notifications.
- **Admin tools:** manage users and roles, activate/deactivate accounts, view activity logs, and configure business settings.
- **Business data isolation:** inventory and operational records are scoped to the signed-in business on the server.
- **Responsive interface:** reusable React components, charts, loading/error/empty states, and toast notifications.

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, React Router, Axios, Recharts, Framer Motion |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas / MongoDB, Mongoose |
| Authentication and security | JWT, bcryptjs, Google Auth Library, Helmet, express-rate-limit |
| Validation and utilities | express-validator, csv-parse, Multer, Nodemailer |
| UI utilities | Lucide React, html5-qrcode, JsBarcode |
| Testing and code quality | Node.js built-in test runner, ESLint, Oxlint |
| Deployment configuration | Netlify (frontend), Render (backend) |

## Project structure

```text
inventory-management-system/
├── client/
│   ├── src/
│   │   ├── api/          # API request helpers
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Shared application state
│   │   ├── pages/        # Application screens
│   │   ├── styles/       # Application styles
│   │   └── utils/        # Frontend utilities
│   └── package.json
├── server/
│   ├── config/           # Database and application configuration
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Authentication, permissions, validation
│   ├── models/           # Mongoose models
│   ├── plugins/           # Database query plugins
│   ├── routes/           # API routes
│   ├── scripts/          # Maintenance and migration scripts
│   ├── tests/            # Backend tests
│   └── server.js
├── docs/
│   └── API.md            # API endpoint reference
├── netlify.toml
└── README.md
```

## Getting started

### Prerequisites

- Node.js **20.19+ or 22.12+** (Node.js 22.12+ is recommended)
- npm
- A MongoDB database: MongoDB Atlas or a local MongoDB Community Server
- Git

### 1. Clone the repository

You need access to this private GitHub repository to clone it.

```bash
git clone https://github.com/Kritikhaneja/inventory-management-system.git
cd inventory-management-system
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create a file named `.env` inside the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
JWT_SECRET=<at-least-32-random-characters>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

# Optional: enable Google sign-in
GOOGLE_CLIENT_ID=

# Optional: use Google DNS if your network has MongoDB SRV lookup issues
USE_GOOGLE_DNS=false
```

Replace the MongoDB URI with your own connection string. Generate a strong JWT secret, for example:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Do not commit your real `.env` file or share its values. The server validates required configuration when it starts.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. You can check it at [http://localhost:5000/api/health](http://localhost:5000/api/health).

### 3. Configure and start the frontend

Open a second terminal from the repository root:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api

# Optional: use the same Google OAuth Client ID configured on the backend
VITE_GOOGLE_CLIENT_ID=
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Account setup and roles

1. On the login page, choose **New user – create a business account**.
2. Sign up using email/password or Google (Google sign-in must be configured).
3. Complete the business details and plan-selection steps.
4. Starting the free trial creates the business and assigns the account the **Admin** role.
5. The Admin can create Manager and Staff accounts from the Admin Panel.

Onboarding progress is saved on the server, so a user can sign in later and continue an unfinished setup.

The application supports three business roles:

- **Admin:** business administration, user and role management, settings, and full operational access.
- **Manager:** operational management, inventory, purchases, sales, and reporting, without Admin-only user management.
- **Staff:** limited day-to-day product, stock, customer, and sales operations.

The backend enforces permissions; hiding an action in the frontend is not the security boundary.

## Environment variables

### Backend — `server/.env`

| Variable | Required | Purpose |
|---|---:|---|
| `PORT` | No | API port; defaults to `5000` |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign JWTs; use at least 32 random characters |
| `JWT_EXPIRES_IN` | No | Token lifetime; defaults to `7d` |
| `CLIENT_URL` | Recommended | Allowed frontend origin(s) for CORS; separate multiple origins with commas |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `USE_GOOGLE_DNS` | Optional | Set to `true` to use Google DNS for MongoDB SRV lookups |
| `TRUST_PROXY` | Optional | Configure when running behind a trusted reverse proxy |

### Frontend — `client/.env`

| Variable | Required | Purpose |
|---|---:|---|
| `VITE_API_URL` | Yes | Backend API base URL, including `/api` |
| `VITE_GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID for the browser |

Environment files are ignored by Git. The repository includes a client environment template; create the backend `server/.env` file yourself as shown above.

## Database setup

For MongoDB Atlas:

1. Create a cluster and a database user.
2. Configure Network Access to allow the machine or deployment host to connect.
3. Copy the application's connection string from **Connect → Drivers**.
4. Put the URI in `MONGO_URI` in `server/.env`.

The application creates collections as records are added. No manual collection creation is required.

## API documentation

See [docs/API.md](docs/API.md) for the endpoint reference, authentication requirements, role access, request details, validation limits, and error responses.

The API is served under `/api`. Authenticated endpoints use:

```http
Authorization: Bearer <token>
```

## Testing and code quality

Run backend tests:

```bash
cd server
npm test
npm run lint
```

Run frontend linting and a production build:

```bash
cd client
npm run lint
npm run build
```

The backend test suite uses Node.js's built-in test runner. Tests that require a real MongoDB instance can be enabled by setting `MONGO_TEST_URI` to a disposable test database URI; those tests are skipped when it is not set.

## Deployment

The repository contains a Netlify configuration for the frontend (`netlify.toml`) and the backend is configured for Render.

### Frontend — Netlify

- Connect the GitHub repository to Netlify.
- The repository's `netlify.toml` sets the build base to `client`, the build command to `npm run build`, and the publish directory to `dist`.
- Set `VITE_API_URL` to the deployed backend URL followed by `/api`.
- If Google sign-in is enabled, set `VITE_GOOGLE_CLIENT_ID`.

### Backend — Render

- Create a Web Service using `server/` as the root directory.
- Build command: `npm install`
- Start command: `npm start`
- Configure `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL` in the Render environment settings.
- Set `TRUST_PROXY` appropriately for the hosting environment. Use a strong production JWT secret.

After deployment, confirm that the backend health endpoint responds and that the frontend can reach the API. Configure the same Google OAuth client ID on both frontend and backend if Google sign-in is enabled.

## Business rules and security notes

- Product price is limited to ₹0.01–₹1,00,00,000, with at most two decimal places.
- Product quantity must be a whole number from 0 to 1000. Stock adjustments accept whole-number amounts from 1 to 1000, and resulting stock must remain within the allowed range.
- Stock updates use atomic database operations to prevent concurrent transactions from overselling the same remaining stock.
- Rate limits protect authentication and other API requests. When deployed behind a proxy, configure `TRUST_PROXY` correctly.
- Uploaded product, category, and profile images are served from `/uploads`; the current implementation does not require login to retrieve a file when its URL is known.
- Payment gateway processing, subscription invoices, and automatic subscription renewals are not implemented. Plan selection currently starts a free trial; it does not process a payment.
- A user belongs to one business; a workspace switcher and platform-wide Super Admin console are not implemented.
- Staff/feature limits displayed on plan screens are informational and are not enforced by the server.

## Development notes

The frontend is built with React and Vite. The backend exposes REST APIs through Express and uses Mongoose for MongoDB access. For a deeper understanding of individual endpoints and role requirements, start with [docs/API.md](docs/API.md).

---

**Repository note:** This repository is currently private and does not include a root-level `LICENSE` file. Do not assume the code is licensed for reuse or redistribution.
