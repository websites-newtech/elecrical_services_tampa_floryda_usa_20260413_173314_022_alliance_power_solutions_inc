# Alliance Power Solutions — Website

Production-ready website for Alliance Power Solutions Inc., Tampa Bay's leading commercial electrical contractor.

## Project Structure

```
website/
├── index.html          # Homepage
├── services.html       # Services page
├── about.html          # About / Company / Team
├── projects.html       # Project portfolio
├── careers.html        # Careers & job listings
├── resources.html      # Licenses & certifications
├── contact.html        # Contact form & quote request
├── assets/
│   ├── css/
│   │   └── main.css    # Complete stylesheet
│   ├── js/
│   │   └── main.js     # Animations, scroll, interactions
│   └── images/         # Place all images here
│       ├── hero_001.jpeg
│       ├── hero_002.jpg
│       ├── hero_003.jpg
│       ├── image_001.jpeg
│       ├── image_002.jpg
│       ├── image_003.jpg
│       ├── image_004.jpg
│       └── image_005.jpg
└── design_decisions.md # Design rationale document
```

## Quick Deploy

### Option 1: GitHub Pages (Free)
1. Create a new GitHub repository
2. Upload all files in the `website/` folder (maintaining folder structure)
3. Go to Settings → Pages
4. Set Source to "Deploy from a branch" → `main` → `/ (root)`
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Recommended — Free tier)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the entire `website/` folder onto the deploy zone
3. Site is live instantly with a Netlify subdomain
4. Connect a custom domain (e.g. apsi.com) in Netlify settings

### Option 3: Netlify via GitHub
1. Push the `website/` folder contents to a GitHub repo
2. Connect the repo to Netlify
3. Build command: (leave empty — static site)
4. Publish directory: `/` (root)
5. Deploy → auto-deploys on every push

### Option 4: Traditional Web Hosting (FTP)
1. Connect to your hosting via FTP (FileZilla, Cyberduck)
2. Upload all files to `public_html/` or `www/`
3. Ensure `index.html` is in the root directory

## Custom Domain Setup

### If using Netlify:
1. Settings → Domain Management → Add custom domain
2. Enter `apsi.com`
3. Update DNS at your domain registrar:
   - Add CNAME record: `www` → `your-site-name.netlify.app`
   - Add A record for apex: Netlify's load balancer IPs (shown in Netlify UI)
4. Enable HTTPS (automatic via Let's Encrypt)

### If using GitHub Pages:
1. Settings → Pages → Custom domain → Enter `apsi.com`
2. Add a `CNAME` file in the repo root with just: `apsi.com`
3. Update DNS at registrar per GitHub's instructions

## Adding Your Images

Place all image files in `assets/images/`. The site references:

| File | Used On |
|------|---------|
| `hero_001.jpeg` | Home hero, About hero, Careers hero |
| `hero_002.jpg` | Services hero, About strip, Resources hero |
| `hero_003.jpg` | Projects hero, Contact hero |
| `image_001.jpeg` | Services commercial section, Projects card 1 |
| `image_002.jpg` | Services design section, Projects card 2 |
| `image_003.jpg` | Services emergency section, Projects card 3 |
| `image_004.jpg` | Services generator section, Projects card 4 |
| `image_005.jpg` | Projects card 5 |

## Contact Form Setup

The contact form currently uses Alpine.js to simulate submission (shows success state after 1.2s). To make it functional:

### Option A: Netlify Forms (Easiest)
Add `netlify` attribute to the form tag:
```html
<form name="quote-request" netlify ...>
```
Netlify automatically captures submissions and emails you.

### Option B: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form, get your endpoint
3. Change form action:
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```
Remove the `@submit.prevent` Alpine handler.

### Option C: EmailJS
Install EmailJS SDK and configure with your email service credentials.

## Updating Content

### Change phone/email:
Search for `hr@apsi.com` across all HTML files and replace with actual contact details.

### Update license number:
Search for `EC13004583` and update if needed.

### Add a new project:
Copy a `.project-card` article block in `projects.html` and update content.

### Add a new job posting:
Copy a `.job-card` article block in `careers.html` and update. The accordion behavior is automatic via Alpine.js.

## Dependencies (CDN — no npm required)

| Library | Version | Purpose |
|---------|---------|---------|
| Alpine.js | 3.14.1 | Mobile menu, accordion, form state |
| Google Fonts | N/A | Bebas Neue + Space Grotesk fonts |

Both load from CDN — no installation required. The site works without a build process.

## Browser Support

- Chrome/Edge 90+ ✓
- Firefox 88+ ✓  
- Safari 14+ ✓
- iOS Safari 14+ ✓
- Samsung Internet 14+ ✓

## Performance Notes

- Hero images: should be optimized to WebP, ~200–400KB
- Use [Squoosh](https://squoosh.app) to convert and compress images
- All images below the fold use `loading="lazy"`
- CSS is ~25KB (uncompressed) — no build step needed
- Alpine.js is ~15KB gzipped

## License

Website design and code created for Alliance Power Solutions Inc. All rights reserved.