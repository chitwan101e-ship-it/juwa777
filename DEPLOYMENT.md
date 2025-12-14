# Deployment Guide for Namecheap Hosting

This guide covers different deployment options for your Next.js website on Namecheap hosting.

## Understanding Your Hosting Type

Namecheap offers different hosting types. Your Next.js app requires different setup based on what you have:

### Option 1: Shared Hosting (Most Common)
- **Limitation**: Typically doesn't support Node.js runtime
- **Solution**: Export Next.js as static files
- **Best for**: Simple websites without server-side features

### Option 2: VPS/Dedicated Server
- **Advantage**: Full control, can install Node.js
- **Solution**: Deploy Node.js application
- **Best for**: Full Next.js features with server-side rendering

### Option 3: Recommended Alternative: Vercel/Netlify
- **Advantage**: Free, easy, designed for Next.js
- **Solution**: Connect GitHub repo, auto-deploy
- **Best for**: Easiest deployment with your domain

---

## Option A: Deploy to Vercel (Recommended - Easiest)

Vercel is made by the creators of Next.js and offers free hosting.

### Steps:
1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click "New Project"
3. Import your repository: `chitwan101e-ship-it/juwa777`
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"
6. After deployment, go to Project Settings → Domains
7. Add your Namecheap domain
8. Update DNS at Namecheap:
   - Add a CNAME record: `www` → `cname.vercel-dns.com`
   - Or A record: `@` → Vercel's IP (shown in dashboard)

**Benefits**: Free, automatic deployments from GitHub, SSL included

---

## Option B: Static Export (For Shared Hosting)

If you have Namecheap shared hosting, you can export your Next.js app as static files.

### Steps:

1. **Update next.config.mjs** (already configured for static export)

2. **Build static files:**
   ```bash
   npm run build
   ```
   This creates an `out` folder with static HTML/CSS/JS files.

3. **Upload to Namecheap:**
   - Log into Namecheap cPanel
   - Go to File Manager
   - Navigate to `public_html` folder
   - Upload all files from the `out` folder
   - Make sure `index.html` is in the root

4. **Configure domain:**
   - In Namecheap, point your domain to the hosting
   - DNS should already be configured if hosting is active

**Note**: Static export means no server-side rendering or API routes.

---

## Option C: VPS Deployment (For Advanced Users)

If you have a VPS from Namecheap:

### Prerequisites:
- SSH access to your VPS
- Node.js installed (v18+)
- PM2 for process management
- Nginx as reverse proxy

### Steps:

1. **SSH into your VPS:**
   ```bash
   ssh your-username@your-server-ip
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone your repository:**
   ```bash
   git clone https://github.com/chitwan101e-ship-it/juwa777.git
   cd juwa777
   npm install
   ```

4. **Build the application:**
   ```bash
   npm run build
   ```

5. **Install PM2:**
   ```bash
   sudo npm install -g pm2
   ```

6. **Start with PM2:**
   ```bash
   pm2 start npm --name "juwa777" -- start
   pm2 save
   pm2 startup
   ```

7. **Configure Nginx:**
   Create `/etc/nginx/sites-available/juwa777`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

8. **Enable site and restart Nginx:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/juwa777 /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

9. **Set up SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

---

## Option D: Netlify (Alternative to Vercel)

Similar to Vercel:

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out` (if static) or `.next` (if SSR)
6. Deploy
7. Add custom domain in Site settings

---

## Quick Decision Guide

- **Easiest & Free**: Use Vercel (Option A)
- **Have Shared Hosting**: Use Static Export (Option B)
- **Have VPS & Need Full Features**: Use VPS Deployment (Option C)
- **Want Alternative to Vercel**: Use Netlify (Option D)

---

## DNS Configuration at Namecheap

Regardless of hosting choice, you'll need to configure DNS:

### For Vercel/Netlify:
- **CNAME**: `www` → `cname.vercel-dns.com` (or Netlify's CNAME)
- **A Record**: `@` → IP address provided by hosting service

### For Namecheap Hosting:
- DNS should auto-configure when you activate hosting
- Or manually point A record to hosting IP

---

## Need Help?

- Check your Namecheap hosting type in your account dashboard
- For VPS: You'll see SSH credentials
- For Shared: You'll see cPanel access
- Contact Namecheap support if unsure

