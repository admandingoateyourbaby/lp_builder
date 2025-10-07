# Setup Guide

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values from Vercel:

```bash
cp .env.local.example .env.local
```

### 1. Prisma Postgres (from Vercel Dashboard)

Go to your Prisma Postgres database in Vercel Dashboard and copy:

- **DATABASE_URL**: Connection string for Prisma Client (with connection pooling)
- **DIRECT_URL**: Direct connection string for migrations

Example:
```
DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=..."
DIRECT_URL="postgresql://user:password@host:5432/database?sslmode=require"
```

### 2. Vercel Blob Storage

Go to your Blob storage in Vercel Dashboard and copy:

- **BLOB_READ_WRITE_TOKEN**: Token for uploading/reading files

Example:
```
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."
```

### 3. Anthropic Claude API

Go to [Anthropic Console](https://console.anthropic.com/) → API Keys:

- **ANTHROPIC_API_KEY**: Your Claude API key

Example:
```
ANTHROPIC_API_KEY="sk-ant-..."
```

### 4. App URL (optional for now)

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Database Setup

Once you have your `.env.local` file configured:

### Push the schema to your database:

```bash
npm run db:push
```

This will:
- Create all tables (templates, pages, domains, click_events)
- Set up relationships and indexes
- Generate the Prisma Client

### (Optional) Open Prisma Studio to view your database:

```bash
npm run db:studio
```

This opens a visual database browser at http://localhost:5555

---

## Start Development

```bash
npm run dev
```

Your app will be running at http://localhost:3000

---

## Troubleshooting

### "Prisma Client not generated"

Run:
```bash
npm run db:generate
```

### "Can't reach database server"

Check that your `DATABASE_URL` and `DIRECT_URL` are correct in `.env.local`

### "Module not found: @/lib/generated/prisma"

The Prisma Client hasn't been generated yet. Run:
```bash
npm run db:push
```
