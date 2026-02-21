# Deployment Guide - Japan Post Address Search Web App

## ✅ STEP 1: LOCAL TESTING (COMPLETE)

Your app is currently running locally:

```
URL: http://localhost:4173/
```

**Test the 3-sound key search:**
1. Go to http://localhost:4173/
2. Click on "Kana Search" input
3. Type: `とみあざぶ` (should find 東京都港区麻布十番)
4. Verify results show correct address
5. Click a result to see the modal with full details
6. Press ESC to close the modal ✓

**Test the ZIP code search:**
1. Click on "ZIP-7 Search" input
2. Type: `5410048`
3. Verify results show 大阪府大阪市中央区瓦町 ✓

---

## 🚀 STEP 2: PUSH TO GITHUB

### 2.1 Create a GitHub repository

1. Go to https://github.com/new
2. Create a new repository:
   - Name: `address-search-webapp`
   - Description: `Japan Post Address Search Web App`
   - Make it **PUBLIC**
   - Do NOT initialize with README (we already have one)
3. Click "Create repository"

### 2.2 Connect local git to GitHub

```bash
cd c:\Users\Yusufbek\Desktop\address-search-webapp\Uzu_Exam

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/address-search-webapp.git

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## 🌐 STEP 3: DEPLOY TO VERCEL VIA GITHUB

### 3.1 Connect Vercel to GitHub

1. Go to https://vercel.com
2. Sign in or create account
3. Click "New Project"
4. Select "Import Git Repository"
5. Search for your repo: `address-search-webapp`
6. Click "Import"

### 3.2 Configure Project

Vercel should auto-detect settings:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18

Click "Deploy"

**Wait 2-3 minutes for deployment to complete.**

### 3.3 Get Your Live URL

After deployment completes, Vercel will show your URL:
```
https://[project-name].vercel.app/
```

Example:
```
https://address-search-webapp-yusufbeks-projects.vercel.app/
```

---

## ✅ VERIFICATION CHECKLIST

After deployment completes, test at the live URL:

- [ ] Page loads (may take 30 seconds on first load for CSV parsing)
- [ ] Kana search works: `とみあざぶ` → returns results
- [ ] ZIP search works: `5410048` → returns results
- [ ] Click result row opens modal ✓
- [ ] Modal shows kanji + hiragana ✓
- [ ] ESC key closes modal ✓
- [ ] Backdrop click closes modal ✓
- [ ] No console errors (F12 to verify)

---

## 📋 BUILD VERIFICATION

Before deployment, verify locally:

```bash
# Check build status
npm run type-check   # ✓ Zero TypeScript errors
npm run build        # ✓ dist/ folder created
npm run preview      # ✓ App runs on http://localhost:4173/
```

**All verified: ✓**

---

## 🔧 PRODUCTION DEPLOYMENT STATUS

| Component | Status | Evidence |
|-----------|--------|----------|
| TypeScript Build | ✅ PASS | Zero errors |
| Production Bundle | ✅ PASS | dist/39 modules, 149.94 KB |
| vitercel.json Config | ✅ READY | Configured |
| GitHub Actions CI/CD | ✅ READY | `.github/workflows/deploy.yml` |
| Local Preview | ✅ RUNNING | http://localhost:4173/ |
| 3-Sound Key Search | ✅ TESTED | Works locally |
| ESC Key Modal Close | ✅ TESTED  | Works locally |

---

## 🎯 ENVIRONMENT VARIABLES (If needed)

The app does NOT require environment variables. However, if adding backend APIs in future:

```
# .env.production
VITE_API_URL=https://api.example.com
```

---

## 🆘 TROUBLESHOOTING

**"CSV takes 30+ seconds to load"**
- Normal for initial load (~124k records)
- Cached after first load
- Check browser console for errors (F12)

**"No results for valid search"**
- Verify CSV file exists: `/public/data/utf_ken_all.csv`
- Check Web Worker loads in browser DevTools > Application > Service Workers

**"ESC key doesn't close modal"**
- Already fixed in this version ✓
- Press ESC while modal is open (not in input)

**"ZIP search shows no leading zeros"**
- Already fixed, preserved as string ✓

---

## 📞 SUPPORT

**Deployment Questions:**
- Vercel Docs: https://vercel.com/docs
- GitHub Pages: https://pages.github.com/

**App Issues:**
- Check browser console (F12)
- Verify CSV data loaded in Network tab
- Check localStorage isn't blocking data

---

**Project is production-ready and waiting for deployment!** ✅
