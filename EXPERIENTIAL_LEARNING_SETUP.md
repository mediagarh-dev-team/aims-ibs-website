# Experiential Learning Page - Dynamic Setup

## Overview
The Experiential Learning page has been fully dynamized with a CMS-powered admin interface for managing all content and images.

## What Was Created

### 1. Database Model
**File:** `src/models/ExperientialLearningPage.js`
- Mongoose schema for storing all page content
- Sections: Banner, Industrial Visits, Case-o-Mania, Live Presentations, Adventure Trip
- Image fields with Cloudinary integration support

### 2. API Routes

#### Admin API
**File:** `src/app/api/admin/pages/experiential-learning/route.js`
- GET: Fetch page content (creates default if none exists)
- PATCH: Update individual sections
- Section-level saving for better performance

#### Public API
**File:** `src/app/api/pages/experiential-learning/route.js`
- GET: Fetch published page content for frontend
- Only returns data if page is published

### 3. Frontend Components (Updated)

**Updated Components:**
- `MainExperientialLearning.jsx` - Fetches data from API, shows loading/error states
- `IndustrialVisits.jsx` - Dynamic tabs with image galleries
- `CaseOMania.jsx` - Dynamic marquee images with custom aspect ratios
- `LivePresentations.jsx` - Two rows of dynamic marquee images
- `AdventureTrip.jsx` - Dynamic tabs with image galleries and load more

### 4. Admin Interface
**File:** `src/components/admin/pages/ExperientialLearningEditor.jsx`

**Features:**
- Section-based accordion layout
- Individual save buttons for each section
- Publish/Unpublish toggle
- Real-time dirty state tracking
- Toast notifications for save status

**Sections:**
1. **Hero Banner** - Image, heading, description, CTA buttons
2. **Industrial Visits** - Multiple tabs with image galleries per company
3. **Case-o-Mania** - Marquee images with custom aspect ratios
4. **Live Presentations** - Two rows of marquee images
5. **Adventure Trip** - Multiple tabs for different adventure groups

**Admin Route:** `/admin/pages/experiential-learning`

### 5. Navigation
**Updated:** `src/components/admin/DashboardShell.jsx`
- Added "Experiential Learning" link to the Web Pages accordion menu

## How to Use

### Admin Panel

1. **Access:** Navigate to `/admin/pages/experiential-learning`

2. **Banner Section:**
   - Upload banner image
   - Set image position (left/center/right)
   - Edit heading (supports HTML `<b>` tags)
   - Edit description
   - Configure CTA buttons

3. **Industrial Visits:**
   - Add/remove company tabs
   - For each tab:
     - Set tab label (company name)
     - Upload multiple images
   - Images automatically organize in a swiper carousel

4. **Case-o-Mania:**
   - Upload marquee images
   - Set custom aspect ratio for each image (width/height)
   - Images display in a horizontal scrolling marquee

5. **Live Presentations:**
   - Manage two rows of images
   - Each row scrolls independently in a marquee
   - Upload images to Row 1 and Row 2 separately

6. **Adventure Trip:**
   - Add/remove adventure group tabs (Bellwethers, Trailblazers, etc.)
   - For each tab:
     - Set tab label
     - Upload multiple images
   - Features "Load More" pagination (12 images per page)

### Image Upload

All images are uploaded manually through the admin interface:
- Click "Add Image" in the respective section
- Upload via Cloudinary integration
- Images are automatically stored with proper folder structure
- Alt text is auto-generated but can be customized

### Publishing

- Each section can be saved independently
- Use the "Publish/Unpublish" button to control page visibility
- Unpublished pages won't be accessible on the frontend

## Technical Details

### Image Folder Structure
```
aims-ibs/experiential-learning/
├── banner/
├── industrial-visits/
│   ├── [tab-id]/
├── case-o-mania/
├── live-presentations/
│   ├── rowOne/
│   ├── rowTwo/
└── adventure-trip/
    └── [tab-id]/
```

### Data Flow
1. Admin edits content in `/admin/pages/experiential-learning`
2. Data saves to MongoDB via `/api/admin/pages/experiential-learning`
3. Frontend fetches from `/api/pages/experiential-learning`
4. Components render dynamically with animations

### Key Features
- **Section-level saving**: Each section saves independently
- **Dirty state tracking**: Shows "Unsaved" badge when content changes
- **Optimistic updates**: UI updates immediately on save
- **Error handling**: Toast notifications for all operations
- **Loading states**: Spinners and skeletons during data fetch
- **Responsive**: Mobile-friendly admin and frontend
- **Animations**: Framer Motion animations preserved
- **SEO-friendly**: Server-side rendering with dynamic meta tags

## Database Schema

### Banner
- image (url, publicId, alt)
- position (left/center/right)
- lineOne (heading with HTML support)
- description
- Primary & Secondary CTA (label + href)

### Industrial Visits
- heading (HTML support)
- description (HTML support)
- tabs[] (id, label, images[])

### Case-o-Mania
- heading (HTML support)
- subheading
- description
- images[] (url, publicId, alt, ratio)

### Live Presentations
- heading (HTML support)
- description (HTML support)
- rowOne[] (images)
- rowTwo[] (images)

### Adventure Trip
- heading (HTML support)
- subheading
- description
- tabs[] (id, label, images[])

## Notes

- All text fields support HTML for inline styling
- Images maintain aspect ratios automatically
- Tabs can be reordered by editing the array order
- Load More feature shows 12 images at a time
- All animations are preserved from original design
- Fallback content displays if API fails
