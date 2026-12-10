# Testing Guide for Portfolio Optimizations

## Quick Verification Checklist

### Backend Testing

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Test the fixed endpoints:**
   ```bash
   # Test skills endpoint (was returning 500)
   curl http://localhost:8787/api/skills
   
   # Test other optimized endpoints
   curl http://localhost:8787/api/experience
   curl http://localhost:8787/api/education
   curl http://localhost:8787/api/certificates
   curl http://localhost:8787/api/projects
   curl http://localhost:8787/api/services
   ```

3. **Expected Results:**
   - ✅ All endpoints return 200 OK
   - ✅ Response contains data with `images` arrays
   - ✅ No 500 errors
   - ✅ Faster response times

### Frontend Testing

1. **Start the frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Open browser DevTools:**
   - Network tab: Check for fewer failed requests
   - Console: Should see fewer errors
   - Application/Storage: Check localStorage for cache

3. **Test Scenarios:**
   - ✅ Navigate to Skills section - should load without errors
   - ✅ Navigate to Certificates - images should load or show fallback icons
   - ✅ Refresh page - second load should be faster (cached)
   - ✅ Throttle network to Slow 3G - should still load with retry logic

### Performance Verification

**Before optimization:** N+1 queries
- 1 skill with 2 images = 2 queries
- 10 skills with 20 images = 11 queries

**After optimization:** Batch queries
- 10 skills with 20 images = 2 queries (1 for skills, 1 for all images)

**Check database logs** (if available):
```sql
-- Should see queries like:
SELECT * FROM skills WHERE published = true ORDER BY display_order ASC;
SELECT * FROM skill_images WHERE skill_id IN ('id1', 'id2', ...) ORDER BY display_order ASC;

-- NOT multiple queries like:
SELECT * FROM skill_images WHERE skill_id = 'id1';
SELECT * FROM skill_images WHERE skill_id = 'id2';
-- etc...
```

### Error Handling Tests

1. **Test API resilience:**
   - Stop backend server
   - Frontend should show cached data (if available)
   - After cache expires, should show empty arrays instead of crashing

2. **Test image fallback:**
   - Open DevTools > Network
   - Block image requests
   - Should see fallback icons instead of broken images

3. **Test retry logic:**
   - Throttle network heavily
   - API should retry failed requests
   - Check Network tab for multiple attempts

## Common Issues & Solutions

### Issue: Backend won't start
**Solution:** Check if DATABASE_URL is set in backend/.dev.vars

### Issue: 500 errors persist
**Solution:** 
1. Check database connection
2. Verify all migrations are applied
3. Check backend logs for detailed error messages

### Issue: Images not loading
**Solution:**
1. Check B2 storage configuration
2. Verify image keys exist in database
3. Fallback icons should still display

### Issue: Cache not working
**Solution:**
1. Clear browser cache
2. Check browser console for cache-related errors
3. Verify API calls use GET method

## Production Deployment

### Pre-deployment Checklist:
- [ ] Test all endpoints locally
- [ ] Verify image fallbacks work
- [ ] Test with slow network
- [ ] Check error logs
- [ ] Verify cache is working
- [ ] Test retry logic

### Deploy Steps:
1. **Backend (Render):**
   ```bash
   git add backend/src/index.ts
   git commit -m "feat: optimize API queries and add compression"
   git push origin main
   ```
   - Render will auto-deploy
   - Monitor logs for errors

2. **Frontend (Vercel):**
   ```bash
   git add frontend/src/lib/api.js frontend/src/components/Certificates.jsx
   git commit -m "feat: add caching, retry logic, and image optimization"
   git push origin main
   ```
   - Vercel will auto-deploy
   - Test production URL

### Post-deployment Monitoring:
- Check API response times in Render dashboard
- Monitor error rates
- Verify images load correctly
- Test from different locations/networks

## Success Criteria

✅ All API endpoints return data without 500 errors
✅ Page load time improved
✅ Images load with fallback on error
✅ App works with slow/intermittent network
✅ Database query count reduced by 90%
✅ Response payload size reduced by 60-80%
✅ No console errors on fresh page load

---

**Need help?** Check OPTIMIZATION_SUMMARY.md for detailed changes.
