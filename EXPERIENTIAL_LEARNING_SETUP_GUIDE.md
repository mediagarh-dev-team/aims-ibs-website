# Experiential Learning Page - Setup Guide

## Problem Solve: 404 Error

Agar aapko page load karte waqt **404 error** aa raha hai, to ye isliye hai kyunki:
1. Database mein page ka data nahi hai
2. Ya page `isPublished: false` hai

## Solution: 3 Options

### Option 1: Script Run Karke Initialize Karo (Recommended)

```bash
# Run initialization script
node scripts/init-experiential-learning.js
```

Ye script automatically:
- Database mein entry create karega
- Default data with `isPublished: true` set karega
- Agar already exist karta hai to publish kar dega

### Option 2: Admin Panel Se Create Karo

1. Server start karo:
   ```bash
   npm run dev
   ```

2. Admin login karo: `http://localhost:3000/admin/login`

3. Navigate karo: **Web Pages → Experiential Learning**

4. Admin panel khulega aur automatically default data create ho jayega

5. **Important**: Top-right corner mein **"Publish"** button click karo

6. Ab visit karo: `http://localhost:3000/experiential-learning`

### Option 3: Development Mode (Auto-Show Unpublished)

Development environment mein unpublished pages bhi show hote hain automatically.

Environment variable check karo `.env.local` mein:
```
NODE_ENV=development
```

Phir server restart karo:
```bash
npm run dev
```

## Data Flow Explained

```
User visits /experiential-learning
         ↓
Page.js (Server Component)
         ↓
API Call: /api/pages/experiential-learning
         ↓
Check Database
         ↓
┌─────────────────┬──────────────────┐
│  Data Exists?   │   isPublished?   │
├─────────────────┼──────────────────┤
│      No         │       -          │ → 404 (Create data first!)
│      Yes        │      No          │ → 404 in production / Show in dev
│      Yes        │      Yes         │ → ✅ Show Page
└─────────────────┴──────────────────┘
```

## Admin Panel Features

### Banner Section
- Upload banner image
- Set heading, description
- Configure CTA buttons

### Industrial Visits
- Add multiple company tabs
- Upload images for each company
- Swiper carousel automatically

### Case-o-Mania
- Add marquee images
- Set custom aspect ratios
- Horizontal scrolling effect

### Live Presentations
- Two separate rows
- Each row scrolls independently
- Opposite direction movement

### Adventure Trip
- Multiple adventure group tabs
- Image galleries with pagination
- Load More feature (12 images per page)

## Image Upload Guide

### Steps:
1. Go to any section in admin panel
2. Click **"Add Image"** button
3. Upload via Cloudinary integration
4. Image automatically saves
5. Click **"Save"** button for that section
6. Click **"Publish"** at top to make it live

### Folder Structure (Cloudinary):
```
aims-ibs/experiential-learning/
├── banner/
├── industrial-visits/
│   ├── britannia/
│   ├── coca-cola/
│   └── ...
├── case-o-mania/
├── live-presentations/
│   ├── rowOne/
│   └── rowTwo/
└── adventure-trip/
    ├── bellwethers/
    ├── trailblazers/
    └── ...
```

## Conditional Rendering

Sections only show if they have data:

| Section | Shows When |
|---------|------------|
| Banner | Always (has defaults) |
| Industrial Visits | Has tabs with at least 1 image |
| Case-o-Mania | Has at least 1 image |
| Live Presentations | Row 1 or Row 2 has images |
| Adventure Trip | Has tabs with at least 1 image |

**Example**: Agar aapne sirf Banner aur Industrial Visits fill kiya hai, to:
- ✅ Banner shows
- ✅ Industrial Visits shows
- ❌ Case-o-Mania hidden
- ❌ Live Presentations hidden
- ❌ Adventure Trip hidden

## Troubleshooting

### Problem: 404 Error
**Solution**: 
1. Run initialization script: `node scripts/init-experiential-learning.js`
2. OR visit admin panel once to auto-create
3. Click Publish button

### Problem: Page shows but sections missing
**Solution**: 
- Sections are hidden if they have no data
- Add images in admin panel for those sections
- Save and check again

### Problem: Images not uploading
**Solution**: 
- Check Cloudinary credentials in `.env.local`
- Make sure you clicked "Save" after uploading
- Check browser console for errors

### Problem: Changes not reflecting
**Solution**: 
- Clear browser cache (Ctrl + Shift + R)
- Or wait 60 seconds (ISR revalidation time)
- Or restart dev server

## API Endpoints

### Public API
```
GET /api/pages/experiential-learning
- Returns published page data
- 404 if not published (in production)
- Shows unpublished in development
```

### Admin API
```
GET /api/admin/pages/experiential-learning
- Requires authentication
- Auto-creates if doesn't exist
- Returns all data (published + unpublished)

PATCH /api/admin/pages/experiential-learning
- Update specific section
- Body: { section: "banner", data: {...} }
```

## Quick Start Checklist

- [ ] MongoDB connection working
- [ ] Run `node scripts/init-experiential-learning.js`
- [ ] Visit `/admin/pages/experiential-learning`
- [ ] Click "Publish" button
- [ ] Visit `/experiential-learning`
- [ ] Upload images in sections
- [ ] Save each section
- [ ] Check frontend

## Support

Agar koi problem aaye to:
1. Check console logs (browser + terminal)
2. Check database mein entry exist karti hai ya nahi
3. Check `isPublished` field `true` hai ya nahi
4. Clear cache and restart server

---

Happy Editing! 🎉
