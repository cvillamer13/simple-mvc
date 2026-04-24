# Simple MVC CRUD App (React + TypeScript + PostgreSQL)

This workspace contains:
- `client`: React + TypeScript frontend (Vite)
- `server`: Node.js + Express + TypeScript MVC backend with PostgreSQL

## 1) Setup PostgreSQL

Create a database (example name: `mvc_crud_db`) and run:

```sql
-- server/sql/schema.sql
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);
```

## 2) Backend setup

1. Go to `server`
2. Copy `.env.example` to `.env`
3. Update DB credentials in `.env`
4. Install and run:

```bash
npm install
npm run dev
```

Backend runs at `http://localhost:5000` by default.

## 3) Frontend setup

1. Go to `client`
2. Install and run:

```bash
npm install
npm run dev
```

Frontend runs at Vite default URL (usually `http://localhost:5173`).

## API Endpoints

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

Request body for create/update:

```json
{
  "name": "Keyboard",
  "price": 1499.99
}
```
