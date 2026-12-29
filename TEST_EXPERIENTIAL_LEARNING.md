# Test Experiential Learning Admin Page

## Issue: Infinite Loader

### Quick Test Steps:

1. **Open Browser DevTools** (F12)
2. Go to **Console** tab
3. Visit: `http://localhost:3000/admin/pages/experiential-learning`
4. Watch console logs

### Expected Console Output:
```
[ExperientialLearning] Starting fetch with token: exists
[ExperientialLearning] Response status: 200
[ExperientialLearning] Response data: { success: true, data: {...} }
[ExperientialLearning] Data set successfully
[ExperientialLearning] Setting loading to false
```

### If You See Error:

#### Error 1: "Unexpected token" or JSON parse error
**Solution**: API returning HTML instead of JSON
- Check if route is properly exported
- Check if middleware is correct

#### Error 2: 404 Not Found
**Solution**: Route not registered
- Restart dev server: `npm run dev`
- Clear .next folder: `rm -rf .next`

#### Error 3: 500 Internal Server Error
**Solution**: Database or model issue
- Check MongoDB connection
- Run: `node scripts/init-experiential-learning.js`

#### Error 4: 401 Unauthorized
**Solution**: Token issue
- Log out and log in again
- Check localStorage for `aims_admin_token`

#### Error 5: Network timeout
**Solution**: API hanging
- Check database connection
- Check if model import is correct

### Manual API Test:

Open browser console and run:
```javascript
// Get token
const token = localStorage.getItem('aims_admin_token');

// Test API
fetch('/api/admin/pages/experiential-learning', {
  headers: { Authorization: `Bearer ${token}` }
})
.then(res => res.json())
.then(data => console.log('API Response:', data))
.catch(err => console.error('API Error:', err));
```

### Check Network Tab:

1. Open DevTools → Network tab
2. Refresh page
3. Find request: `experiential-learning`
4. Click on it
5. Check:
   - **Status**: Should be 200
   - **Response**: Should be JSON with data
   - **Time**: Should complete (not pending forever)

### Common Fixes:

1. **Restart Dev Server**
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

2. **Clear Next.js Cache**
   ```bash
   rm -rf .next
   npm run dev
   ```

3. **Initialize Database**
   ```bash
   node scripts/init-experiential-learning.js
   ```

4. **Check Model Import**
   Open: `src/app/api/admin/pages/experiential-learning/route.js`
   Make sure: `import ExperientialLearningPage from '@/models/ExperientialLearningPage';`

5. **Verify Model File**
   Check if file exists: `src/models/ExperientialLearningPage.js`

### Debug Mode:

Temporarily add this at top of ExperientialLearningEditor.jsx:
```javascript
console.log('Component mounted');
console.log('Token:', token ? 'exists' : 'missing');
console.log('Loading:', loading);
console.log('Data:', data);
```

This will help identify where it's stuck!
