# Installation & Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MongoDB ([Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- Git ([Download](https://git-scm.com/))

### Step 1: Clone the Repository

```bash
git clone https://github.com/AakashTiwari789/ecommerce-platform.git
cd ecommerce-platform
```

### Step 2: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_very_secret_key_here
NODE_ENV=development
```

If using MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
```

Start the backend:
```bash
npm start
# For development with auto-reload:
npm run dev
```

### Step 3: Frontend Setup

Open a new terminal and navigate to frontend:

```bash
cd frontend
```

Serve using Python (built-in):
```bash
python -m http.server 8000
```

Or using Node.js http-server:
```bash
npx http-server
```

Visit: `http://localhost:8000`

## Production Deployment

### Backend Deployment on Heroku

1. **Install Heroku CLI:**
   ```bash
   # On Windows - Download from https://devcenter.heroku.com/articles/heroku-cli
   # Or using npm: npm install -g heroku
   ```

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create Heroku app:**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set environment variables:**
   ```bash
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set NODE_ENV=production
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **View logs:**
   ```bash
   heroku logs --tail
   ```

### Frontend Deployment on Netlify

1. **Using Netlify Drop:**
   - Visit https://app.netlify.com/drop
   - Drag and drop the `frontend` folder

2. **Using GitHub:**
   - Push frontend to GitHub
   - Connect repository in Netlify dashboard
   - Build command: (leave empty for static)
   - Publish directory: `frontend`

3. **Update API URL:**
   In `frontend/js/app.js`, update:
   ```javascript
   const API_BASE_URL = 'https://your-heroku-app.herokuapp.com/api';
   ```

### Frontend Deployment on Vercel

1. **Push to GitHub**
2. **Import project in Vercel dashboard**
3. **Configure:**
   - Framework: Other (or Next.js if converting)
   - Root Directory: `frontend`
4. **Deploy**

### Frontend Deployment on GitHub Pages

1. **Update base URL in app.js for backend API**
2. **Commit and push to main branch**
3. **Enable GitHub Pages in repository settings**
4. **Select `main` branch and `frontend` folder**

## Database Backup

### MongoDB Atlas Export:
1. Go to Atlas dashboard
2. Select cluster
3. Click "..." menu
4. Select "Export"
5. Download backup file

### MongoDB Local Backup:
```bash
mongodump --db ecommerce --out ./backup
mongorestore --db ecommerce ./backup/ecommerce
```

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access in MongoDB Atlas

### CORS Errors
- Ensure backend is running on correct port
- Check API_BASE_URL in frontend/js/app.js
- Verify CORS is enabled in backend/server.js

### JWT Token Errors
- Clear browser localStorage
- Generate new token by logging in again
- Check JWT_SECRET in .env file

## Performance Optimization

### Backend:
- Enable caching
- Implement pagination for product list
- Use indexes on MongoDB collections
- Compress responses with gzip

### Frontend:
- Minify CSS and JavaScript
- Optimize images
- Use service workers for caching
- Lazy load products

## Security Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Never commit .env file
- [ ] Use HTTPS in production
- [ ] Validate all user inputs
- [ ] Implement rate limiting
- [ ] Use secure password requirements
- [ ] Enable CORS only for trusted domains
- [ ] Regular security updates for dependencies

## Monitoring & Logging

### Backend:
```bash
# View logs
heroku logs --tail

# CPU and Memory usage
heroku dyno:type
```

### Frontend:
- Use browser DevTools
- Set up error tracking (Sentry, etc.)
- Monitor API response times
