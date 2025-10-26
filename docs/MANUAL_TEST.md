# Manual Login Test

## Quick Console Test

**After opening http://localhost:5173/login:**

1. Press F12 (open DevTools)
2. Go to Console tab
3. Copy and paste this code:

```javascript
// Test 1: Check API connection
fetch('http://localhost:8000/api/v1/users/login/', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    employee_id: '010101',
    password: 'Avitrack123!'
  })
})
.then(r => r.json())
.then(d => console.log('✅ Direct API Test:', d))
.catch(e => console.error('❌ API Error:', e))
```

**Expected Result:**
```json
{
  "success": true,
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "user": {...}
}
```

## If That Works:

Then the issue is in our axios client. Run this in console:

```javascript
// Test 2: Check axios configuration
import { useAuthStore } from './stores/auth'
const store = useAuthStore()
const result = await store.login('010101', 'Avitrack123!')
console.log('Store login result:', result)
```

## Report Back:

Send me:
1. What appears in console for Test 1
2. What appears in console for Test 2 (if Test 1 worked)
3. Any error messages in red

