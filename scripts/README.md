# Seed Scripts

This directory contains data seeding scripts for populating the CMS database with initial content.

## Available Scripts

### Faculty Page Seeder

**File:** `seed-faculty-page.mjs`

Seeds the Faculty page with:
- Banner content and CTAs
- 37 core faculty members with qualifications and expertise areas
- 4 international faculty members with bios
- Default image URLs (pointing to existing static assets)

**Usage:**

```bash
npm run seed:faculty
```

Or directly:

```bash
node scripts/seed-faculty-page.mjs
```

**What it does:**
1. Connects to MongoDB using `MONGODB_URI` from `.env.local`
2. Creates or updates the `faculty` document in the `facultypages` collection
3. Sets `isPublished: true` by default
4. Uses relative image paths (e.g., `images/faculty/core-faculty-img-1.webp`)
5. Admin can later replace these with Cloudinary-uploaded images

**When to run:**
- First time setup
- After wiping the database
- To reset faculty data to defaults

## Notes

- All seed scripts read `.env.local` to get the MongoDB connection string
- Existing documents are updated (upsert), not duplicated
- Image URLs use relative paths by default — admin uploads will replace them with Cloudinary URLs
- Seed scripts are idempotent — safe to run multiple times
