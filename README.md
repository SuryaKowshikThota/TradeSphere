# TradeSphere (Next.js + MongoDB)

A virtual stock trading platform. React pages, Next.js App Router, API routes, MongoDB database.

## Run it

1. Install Node.js 18.18 or newer.
2. Create a MongoDB database (MongoDB Atlas is free). Create a database user, and under Network Access add your IP address.
3. Copy `.env.local.example` to `.env.local` and fill in:
   - `MONGODB_URI` - your connection string (end it with `/tradesphere`)
   - `JWT_SECRET` - any long random text
4. In this folder run:

```bash
npm install
npm run dev
```

Open http://localhost:3000 and use "Use the demo account" (demo@tradesphere.com / 123456).
The collections (users, holdings, transactions, stocks) are created automatically.

## Folders

```text
src/app/page.js          login page  (/)
src/app/(app)/           pages that need a login: dashboard, chart, market, holdings, history, learn
src/app/api/             backend routes: auth, me, stocks, trade, holdings, transactions, account/reset
src/components/          React components
src/context/             logged-in user and live prices, shared by all pages
src/lib/                 database connection, login cookie, price logic, helpers
src/models/              MongoDB collections: User, Holding, Transaction, Stock
```

## Good to know

- Passwords are hashed with bcrypt. Login uses a signed cookie (JWT, httpOnly, 7 days).
- Trades are checked on the server, and the price comes from the database.
- Prices move once every 4 seconds when someone asks for them, and are shared by all users.
- Forgot password: a 6-digit code is stored (hashed, 10 minutes). With no email service, the code is shown on screen. Send it by email (for example with Nodemailer) before using this for real.
