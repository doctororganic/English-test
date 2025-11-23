# Deployment Guide - GitHub Pages

## 🚀 Quick Start

Your app is now configured for GitHub Pages deployment! Follow these steps to make it live:

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/doctororganic/English-test`
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - **Source**: `GitHub Actions` (NOT "Deploy from a branch")
5. Save the settings

## Step 2: Add GitHub Secrets (Optional - for Gemini API)

If you want to use the translation feature with Gemini API:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: Your Gemini API key
4. Click **Add secret**

> **Note**: Without this secret, the translation feature will show simulated translations.

## Step 3: Deploy

The deployment happens automatically when you push to:
- `main` branch
- `cursor/improve-code-quality-and-security-composer-1-adf8` branch

### Manual Deployment

If you want to trigger deployment manually:

1. Go to **Actions** tab in your repository
2. Select **Deploy to GitHub Pages** workflow
3. Click **Run workflow**
4. Select your branch and click **Run workflow**

## Step 4: Access Your Live Site

After deployment completes (usually 1-2 minutes), your site will be available at:

**https://doctororganic.github.io/English-test/**

## 📝 Important Notes

### Repository Visibility
- **Public repositories**: Free GitHub Pages hosting
- **Private repositories**: Requires GitHub Pro/Team plan

### Custom Domain (Optional)
If you want to use a custom domain:

1. Add a `CNAME` file in the `public/` folder with your domain name
2. Update DNS records as per GitHub Pages instructions
3. Update `vite.config.ts` base path from `/English-test/` to `/`

### Base Path
The app is configured to work at `/English-test/` path. If you want to deploy to root domain:

1. Update `vite.config.ts` line 10:
   ```typescript
   const base = '/'; // Instead of '/English-test/'
   ```
2. Update `public/404.html` line 59:
   ```html
   <script type="module" src="/index.tsx"></script>
   ```

## 🔍 Troubleshooting

### Build Fails
- Check GitHub Actions logs for errors
- Ensure `package.json` has all dependencies
- Verify Node.js version (should be 20)

### Site Shows 404
- Wait a few minutes after deployment
- Clear browser cache
- Check if GitHub Pages is enabled in Settings

### Assets Not Loading
- Verify base path in `vite.config.ts` matches repository name
- Check browser console for 404 errors
- Ensure `.nojekyll` file exists in root

## 📊 Deployment Status

Check deployment status:
- **Actions** tab → Latest workflow run
- Green checkmark = Success ✅
- Red X = Failed ❌ (check logs)

---

**Need Help?** Check GitHub Actions logs or GitHub Pages documentation.
