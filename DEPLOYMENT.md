# 🚀 Deployment Guide

## Pushing to GitHub

Since you already have a GitHub repository set up at `https://github.com/rishisallin/Greek-Rank.git`, follow these steps to push your code:

### 1. Add the Remote Repository

```bash
cd C:\Users\rismo\greek-rush
git remote add origin https://github.com/rishisallin/Greek-Rank.git
```

### 2. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

You may need to authenticate with GitHub. If prompted:
- Use your GitHub username
- Use a Personal Access Token (PAT) instead of password
  - Generate one at: https://github.com/settings/tokens

### 3. Verify on GitHub

Visit `https://github.com/rishisallin/Greek-Rank` to see your code!

---

## Deploying to Vercel (Recommended)

Vercel offers free hosting for React/Vite apps with automatic deployments.

### Quick Deploy

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd C:\Users\rismo\greek-rush
   vercel
   ```

3. **Follow the prompts:**
   - Link to existing project? No
   - Project name: greek-rush
   - Directory: ./
   - Build command: npm run build
   - Output directory: dist

### Automatic Deployments

Connect your GitHub repo to Vercel for automatic deployments:
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Import your Greek-Rank repository
4. Vercel will auto-detect Vite settings
5. Click Deploy!

Your app will be live at: `https://greek-rush.vercel.app` (or similar)

---

## Deploying to Netlify

### Option 1: Drag & Drop

1. Build your app: `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the upload area

### Option 2: CLI Deploy

```bash
npm install -g netlify-cli
netlify login
cd C:\Users\rismo\greek-rush
npm run build
netlify deploy --prod --dir=dist
```

### Option 3: Continuous Deployment

1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub repository
3. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

---

## Environment Variables

If you add backend APIs later, create a `.env` file:

```env
VITE_API_URL=https://your-api-url.com
VITE_FIREBASE_KEY=your-key-here
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

**Important:** Never commit `.env` files with secrets!

---

## Custom Domain

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS

---

## Performance Tips

### Build Optimization
```bash
npm run build
```

The build process:
- ✅ Minifies JavaScript and CSS
- ✅ Optimizes images
- ✅ Tree-shakes unused code
- ✅ Generates source maps

### Lighthouse Score Goals
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 90+

---

## Monitoring

### Add Analytics

**Google Analytics**
```bash
npm install react-ga4
```

**Vercel Analytics**
```bash
npm install @vercel/analytics
```

### Error Tracking

**Sentry**
```bash
npm install @sentry/react
```

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - run: npm run lint
```

---

## Troubleshooting

### Build Fails
- Check Node version: `node --version` (need v18+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run build`

### Deployment Issues
- Ensure `dist` folder exists after build
- Check build command in platform settings
- Verify environment variables are set

---

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Deploy to Vercel/Netlify
3. 🔄 Set up automatic deployments
4. 📊 Add analytics
5. 🔒 Add authentication (optional)
6. 🗄️ Connect to backend API (when ready)

---

**Need help?** Open an issue on GitHub!

Happy deploying! 🎉

