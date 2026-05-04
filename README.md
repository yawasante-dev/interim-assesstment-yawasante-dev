# interim-assesstment-yawasante-dev

# Coinbase Clone — Backend API

Node.js + Express + MongoDB REST API for the Coinbase Clone frontend.

## Setup

```bash
npm install
cp .env.example .env   # fill in your MONGO_URI and JWT_SECRET
npm run dev            # starts with nodemon on port 5000
```

## Seed the database

```bash
node seed.js
```

---

## API Reference

### Auth

| Method | Route            | Description        | Auth Required |
|--------|------------------|--------------------|---------------|
| POST   | /auth/register   | Create account     | No            |
| POST   | /auth/login      | Login              | No            |
| POST   | /auth/logout     | Logout             | Yes           |

**Register body:**
```json
{ "name": "John", "email": "john@example.com", "password": "secret123" }
```

**Login body:**
```json
{ "email": "john@example.com", "password": "secret123" }
```

---

### User

| Method | Route          | Description       | Auth Required |
|--------|----------------|-------------------|---------------|
| GET    | /user/profile  | Get user profile  | Yes ✅        |

Protected routes require a valid JWT — sent automatically via HTTP-only cookie, or pass `Authorization: Bearer <token>` header.

---

### Crypto

| Method | Route             | Description                   | Auth Required |
|--------|-------------------|-------------------------------|---------------|
| GET    | /crypto           | Get all cryptocurrencies      | No            |
| GET    | /crypto/gainers   | Top gainers (sorted)          | No            |
| GET    | /crypto/new       | New listings (sorted)         | No            |
| GET    | /crypto/:id       | Get single crypto by ID       | No            |
| POST   | /crypto           | Add new cryptocurrency        | No            |

**POST /crypto body:**
```json
{
  "name": "Bitcoin",
  "symbol": "BTC",
  "price": 67450.23,
  "image": "https://...",
  "change24h": 2.5
}
```

---

## Deployment (Render)

1. Push to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Set environment variables from `.env.example`
4. Build command: `npm install`
5. Start command: `node server.js`
