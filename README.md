# AutoJOIN Admin Dashboard

## 🚀 Render Deployment Guide

### Quick Start

1. **Prepare the repository:**
```bash
cd admin
chmod +x deploy-to-render.sh
./deploy-to-render.sh
```

2. **Create GitHub repository:**
   - Go to GitHub and create a new repository
   - Name it: `admin-dashboard`
   - Make it public

3. **Connect to GitHub:**
```bash
git remote add origin https://github.com/yourusername/admin-dashboard.git
git push -u origin main
```

4. **Deploy to Render:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Connect your repository
   - Configure settings (see below)

### Render Configuration

#### Service Settings:
```
Name: autojoin-admin-dashboard
Region: Singapore (Asia)
Branch: main
Root Directory: (leave empty)
Runtime: Node
Build Command: npm install && npm run build
Start Command: npm start
```

#### Environment Variables:
```
NODE_ENV=production
REACT_APP_API_BASE_URL=https://apiserverjoin-production.up.railway.app
REACT_APP_SOCKET_URL=https://apiserverjoin-production.up.railway.app
```

#### Advanced Settings:
```
Auto-Deploy: Yes
Health Check Path: /
```

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Test build locally
npx serve -s build
```

### Project Structure

```
admin/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js              # Main app component
│   ├── environment.js       # Environment configuration
│   ├── config.js           # API configuration
│   ├── socket.js           # Socket.io setup
│   └── components/         # React components
├── package.json
├── static.json             # Render configuration
├── build.sh               # Build script
└── deploy-to-render.sh    # Deployment helper
```

### Features

- ✅ Real-time chat with users
- ✅ User management dashboard
- ✅ Message history
- ✅ File upload support
- ✅ Mobile responsive
- ✅ Real-time notifications

### Troubleshooting

#### Build Errors:
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### API Connection Issues:
```javascript
// Check environment in browser console
console.log(process.env.NODE_ENV);
console.log(process.env.REACT_APP_API_BASE_URL);
```

#### CORS Issues:
- Verify API URL in `environment.js`
- Check CORS settings in API server
- Test API endpoint directly

### Environment Configuration

The app uses different configurations for development and production:

```javascript
// environment.js
const environments = {
  development: {
    API_BASE_URL: 'http://localhost:5001',
    SOCKET_URL: 'http://localhost:5001',
    FRONTEND_URL: 'http://localhost:3000'
  },
  production: {
    API_BASE_URL: 'https://apiserverjoin-production.up.railway.app',
    SOCKET_URL: 'https://apiserverjoin-production.up.railway.app',
    FRONTEND_URL: 'https://your-admin-app.onrender.com'
  }
};
```

### Support

For issues:
1. Check build logs in Render dashboard
2. Verify environment variables
3. Test API connection
4. Check browser console for errors

### License

This project is part of the AutoJOIN Bot system.
