# Divine Tools Hub - 216 Astrology & Spiritual Tools

Complete collection of 216 web tools for astrology, numerology, tarot, and spiritual practices.

## Quick Start

### Option 1: Using Python Generator (Recommended)

1. Install Python 3.7+ if not already installed
2. Run the generator script:
   ```bash
   python generate_all_tools.py
   ```
3. All 216 tools will be generated in their respective folders

### Option 2: Manual Generation

Each tool follows the template structure:
- `index.html` - Main HTML file
- `style.css` - Styling (shared template)
- `script.js` - JavaScript logic
- `metadata.json` - Tool metadata

## Tool Structure

Each tool is in its own folder named with a URL-friendly slug:
- `birth-chart-generator/`
- `moon-sign-calculator/`
- etc.

## Categories

1. **Birth Chart Tools** (20 tools)
2. **Compatibility & Love** (15 tools)
3. **Predictions** (13 tools)
4. **Numerology** (14 tools)
5. **Moon & Lunar** (11 tools)
6. **Zodiac Personality** (14 tools)
7. **Tarot & Astrology** (7 tools)
8. **Spiritual Tools** (12 tools)
9. **Time & Transit** (9 tools)
10. **Vedic Astrology** (12 tools)
11. **Chinese Zodiac** (8 tools)
12. **Angel & Universe** (8 tools)
13. **Aesthetic & Fun** (8 tools)
14. **Relationship & Life** (6 tools)
15. **Astro Quiz** (6 tools)
16. **Advanced Astrology** (20 tools)
17. **Predictive Astrology** (15 tools)
18. **Relationship Astrology** (10 tools)
19. **Mundane Astrology** (8 tools)

**Total: 216 tools**

## Deployment

### Vercel
1. Connect your GitHub repository
2. Vercel will auto-detect and deploy
3. All tools will be available at `yourdomain.com/tool-slug/`

### Netlify
1. Connect your repository
2. Build command: (none needed - static files)
3. Publish directory: `divine-tools-hub/`

## File Structure

```
divine-tools-hub/
├── generate_all_tools.py    # Generator script
├── index.html                # Homepage
├── category-*.html           # Category pages
├── search.html               # Search page
├── sitemap.xml               # Sitemap
├── rss.xml                   # RSS feed
├── birth-chart-generator/    # Tool 1
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── metadata.json
├── moon-sign-calculator/    # Tool 2
│   └── ...
└── ... (216 tools total)
```

## Features

- ✅ SEO Optimized (meta tags, OpenGraph, JSON-LD)
- ✅ Dark/Light Mode Toggle
- ✅ Mobile Responsive
- ✅ Error Handling
- ✅ Export Functionality
- ✅ Copy to Clipboard
- ✅ Keyboard Shortcuts

## Support

For issues or questions, refer to the tool factory template documentation.

