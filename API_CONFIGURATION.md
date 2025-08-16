# 🔗 API Configuration Guide

## 📋 Overview
এই ফাইলটি API endpoints কে dynamic করে তোলার জন্য তৈরি করা হয়েছে। এখন আপনি এক জায়গায় পরিবর্তন করলেই সব জায়গায় পরিবর্তন হবে।

## 🔧 Quick Configuration

### 1. Development (Localhost)
```javascript
// admin/src/config.js ফাইলে
development: {
  API_BASE_URL: 'http://localhost:5001',
  SOCKET_URL: 'http://localhost:5001',
  MEDIA_BASE_URL: 'http://localhost:5001/media',
  FRONTEND_URL: 'http://localhost:3000'
}
```

### 2. Production
```javascript
// admin/src/config.js ফাইলে
production: {
  API_BASE_URL: 'https://your-production-domain.com',
  SOCKET_URL: 'https://your-production-domain.com',
  MEDIA_BASE_URL: 'https://your-production-domain.com/media',
  FRONTEND_URL: 'https://your-frontend-domain.com'
}
```

### 3. Staging
```javascript
// admin/src/config.js ফাইলে
staging: {
  API_BASE_URL: 'https://staging-your-domain.com',
  SOCKET_URL: 'https://staging-your-domain.com',
  MEDIA_BASE_URL: 'https://staging-your-domain.com/media',
  FRONTEND_URL: 'https://staging-your-domain.com'
}
```

## 🚀 How to Change URLs

### Method 1: Edit config.js
1. `admin/src/config.js` ফাইলটি খুলুন
2. আপনার environment এর URL গুলো পরিবর্তন করুন
3. Save করুন

### Method 2: Environment Variables
```bash
# Development
NODE_ENV=development npm start

# Production
NODE_ENV=production npm start

# Staging
NODE_ENV=staging npm start
```

## 📁 Files Updated

✅ `admin/src/apiConfig.js` - Dynamic API endpoints
✅ `admin/src/config.js` - Simple configuration
✅ `admin/src/environment.js` - Environment detection
✅ `admin/src/App.js` - Updated to use dynamic URLs
✅ `admin/src/socket.js` - Updated socket connection
✅ `admin/src/components/ChatWindow.js` - Updated API calls
✅ `admin/src/components/Broadcast.js` - Updated API calls

## 🔍 Current Configuration

বর্তমান configuration দেখতে:
```javascript
import apiConfig from './apiConfig.js';
console.log(apiConfig.getCurrentConfig());
```

## ✅ Benefits

1. **এক জায়গায় পরিবর্তন** - সব জায়গায় পরিবর্তন হবে
2. **Environment Support** - Development, Staging, Production
3. **Easy Maintenance** - সহজে maintain করা যায়
4. **No Hardcoded URLs** - কোথাও hardcoded URL নেই

## 🛠️ Usage Examples

```javascript
// API calls
fetch(apiConfig.getDashboardUsers(1, 10))
fetch(apiConfig.getChatMessages(userId))
fetch(apiConfig.sendBroadcast())

// Socket connection
const socket = io(apiConfig.getSocketUrl())

// Media URLs
const mediaUrl = apiConfig.mediaUrl + '/image.jpg'
```

## 📞 Support

যদি কোন সমস্যা হয়:
1. `admin/src/config.js` ফাইলটি চেক করুন
2. Environment variables সেট করা আছে কিনা দেখুন
3. Console এ error messages দেখুন 