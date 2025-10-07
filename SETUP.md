# Setup Guide

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values from Vercel:

```bash
cp .env.local.example .env.local
```

### 1. Prisma Postgres (from Vercel Dashboard)

Go to your Prisma Postgres database in Vercel Dashboard → **`.env.local`** tab and copy all three variables:

- **PRISMA_DATABASE_URL**: Connection with Prisma Accelerate (pooling, caching)
- **POSTGRES_URL**: Direct connection for migrations
- **DATABASE_URL**: Direct connection (same as POSTGRES_URL)

Example:
```
PRISMA_DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=..."
POSTGRES_URL="postgresql://user:password@host:5432/database?sslmode=require"
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
```

### 2. Vercel Blob Storage

Go to your Blob storage in Vercel Dashboard and copy:

- **BLOB_READ_WRITE_TOKEN**: Token for uploading/reading files

Example:
```
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."
```

### 3. AI Provider (Claude or Gemini)

This app supports two AI providers for template extraction. You only need to set up **one** of them.

#### Option A: Anthropic Claude (Recommended)

1. Go to [Anthropic Console](https://console.anthropic.com/) → API Keys
2. Create an API key
3. Set in `.env.local`:

```
AI_PROVIDER=claude
ANTHROPIC_API_KEY="sk-ant-..."
```

#### Option B: Google Gemini

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Set in `.env.local`:

```
AI_PROVIDER=gemini
GOOGLE_GEMINI_API_KEY="..."
```

**Note:** You can switch between providers at any time by changing the `AI_PROVIDER` value.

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
