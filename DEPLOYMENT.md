# Deployment Guide - Japan Post Address Search Web App

## ✅  LOCAL TESTING (COMPLETE)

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


