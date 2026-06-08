# Backend (Node + Express + Mongo)

Quick scaffold for a minimal backend.

Getting started:

1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. Install dependencies:

```powershell
cd backend
npm install
```

3. Start in dev mode:

```powershell
npm run dev
```

APIs:
- `GET /api/ping` - health check
- `GET /api/items` - list items
- `POST /api/items` - create { name }
- `DELETE /api/items/:id` - delete item
