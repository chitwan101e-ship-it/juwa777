# Quick Deployment Guide

## 🚀 Recommended: Deploy to Vercel (5 minutes)

**This is the easiest option and works perfectly with your GitHub repo.**

### Steps:

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account

2. **Import Project:**
   - Click "Add New..." → "Project"
   - Find and select: `chitwan101e-ship-it/juwa777`
   - Click "Import"

3. **Configure (Auto-detected):**
   - Framework Preset: Next.js ✓
   - Build Command: `npm run build` ✓
   - Output Directory: `.next` ✓
   - Install Command: `npm install` ✓
   - Click "Deploy"

4. **Wait for Deployment:**
   - Takes 2-3 minutes
   - You'll get a URL like: `juwa777.vercel.app`

5. **Connect Your Namecheap Domain:**
   - In Vercel dashboard, go to your project
   - Click "Settings" → "Domains"
   - Add your domain (e.g., `yourdomain.com`)
   - Vercel will show DNS instructions

6. **Update DNS at Namecheap:**
   - Log into Namecheap
   - Go to Domain List → Manage
   - Go to "Advanced DNS"
   - Add these records:
     - **Type**: A Record
       - **Host**: `@`
       - **Value**: `76.76.21.21` (Vercel's IP - check Vercel dashboard for current IP)
     - **Type**: CNAME Record
       - **Host**: `www`
       - **Value**: `cname.vercel-dns.com`
   - Save changes (DNS propagation takes 5-60 minutes)

**Done!** Your site will be live at your domain with free SSL certificate.

---

## 📦 Alternative: Static Export for Shared Hosting

If you have Namecheap shared hosting (cPanel), use this method:

### Step 1: Enable Static Export

Edit `next.config.mjs` and uncomment the static export line:

```javascript
output: 'export',  // Remove the // to enable
```

### Step 2: Build Static Files

```bash
npm run build:static
```

This creates an `out` folder with all static files.

### Step 3: Upload to Namecheap

1. Log into Namecheap cPanel
2. Open File Manager
3. Go to `public_html` folder
4. Delete any existing files
5. Upload ALL files from the `out` folder
6. Make sure `index.html` is in the root of `public_html`

### Step 4: Verify

Visit your domain - your site should be live!

**Note**: Static export means no server-side features. If you need those, use Vercel or VPS.

---

## 🖥️ VPS Deployment (Advanced)

If you have a VPS from Namecheap, see `DEPLOYMENT.md` for detailed VPS setup instructions.

---

## ❓ Which Option Should I Choose?

- **Don't know your hosting type?** → Use Vercel (Option 1) - it's free and easiest
- **Have shared hosting?** → Use Static Export (Option 2)
- **Have VPS?** → Use VPS Deployment (see DEPLOYMENT.md)

---

## 🔧 Troubleshooting

### DNS Not Working?
- Wait 24-48 hours for DNS propagation
- Check DNS with: `nslookup yourdomain.com`
- Clear your browser cache

### Build Errors?
- Make sure Node.js 18+ is installed
- Run `npm install` first
- Check error messages in terminal

### Need Help?
- Vercel: Check their docs or support
- Namecheap: Contact their support
- GitHub: Your code is at `github.com/chitwan101e-ship-it/juwa777`

