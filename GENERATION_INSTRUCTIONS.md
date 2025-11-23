# Complete Tool Generation Instructions

## Overview

This project contains 216 astrology and spiritual tools. The generator script (`generate_all_tools.py`) will create all tools automatically.

## Prerequisites

- Python 3.7 or higher
- All template files in `../tool-factory-template/`

## Generation Steps

### Step 1: Install Python (if not installed)

Download from https://www.python.org/downloads/

### Step 2: Run the Generator

```bash
cd divine-tools-hub
python generate_all_tools.py
```

This will:
- Generate all 216 tool folders
- Create index.html, style.css, script.js, and metadata.json for each tool
- Organize tools by category

### Step 3: Verify Generation

Check that all 216 folders were created:
```bash
# Count tool directories
ls -d */ | wc -l
```

Should show 216 directories.

### Step 4: Generate Supporting Files

After tools are generated, create:
- Sitemap: Run `python generate_sitemap.py`
- RSS Feed: Run `python generate_rss.py`
- Category Pages: Run `python generate_category_pages.py`

## Tool Structure

Each generated tool contains:

```
tool-slug/
├── index.html      # Main page with placeholders replaced
├── style.css       # Styling (copied from template)
├── script.js       # JavaScript with custom logic
└── metadata.json   # Tool metadata
```

## Customization

### Adding New Tools

1. Edit `generate_all_tools.py`
2. Add tool definition to `get_all_tools()` function
3. Run generator again

### Modifying Tool Logic

1. Edit logic functions in `generate_all_tools.py`
2. Regenerate affected tools

### Updating Templates

1. Edit files in `../tool-factory-template/`
2. Regenerate all tools

## Deployment

### Vercel
1. Push to GitHub
2. Connect to Vercel
3. Deploy (static site, no build needed)

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Set publish directory to `divine-tools-hub/`

## Troubleshooting

### Python not found
- Install Python from python.org
- Add Python to PATH during installation

### Template files not found
- Ensure `tool-factory-template/` is in parent directory
- Check file paths in script

### Generation errors
- Check Python version (3.7+)
- Verify template files exist
- Check file permissions

## Manual Generation

If Python is unavailable, you can generate tools manually:

1. Copy template files from `tool-factory-template/`
2. Replace placeholders:
   - `{{TOOL_TITLE}}` → Tool name
   - `{{TOOL_DESCRIPTION}}` → Description
   - `{{CATEGORY}}` → Category name
   - `{{INPUT_FIELDS}}` → HTML input fields
   - `{{EXAMPLE}}` → Example data
3. Customize `executeLogic()` in script.js
4. Create metadata.json

## Support

Refer to `tool-factory-template/README.md` for detailed template usage.

