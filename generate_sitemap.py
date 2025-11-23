#!/usr/bin/env python3
"""Generate sitemap.xml for all tools"""

import os
import json
from pathlib import Path
from datetime import datetime

def create_sitemap():
    """Generate sitemap.xml with all tools"""
    base_url = "https://divinetoolshub.com"
    tools = []
    
    # Find all tool directories
    script_dir = Path(__file__).parent
    for tool_dir in script_dir.iterdir():
        if tool_dir.is_dir() and (tool_dir / 'metadata.json').exists():
            with open(tool_dir / 'metadata.json', 'r') as f:
                metadata = json.load(f)
                tools.append({
                    'slug': metadata['slug'],
                    'lastmod': datetime.now().strftime('%Y-%m-%d')
                })
    
    # Generate sitemap
    sitemap = f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>{base_url}/</loc>
        <lastmod>{datetime.now().strftime('%Y-%m-%d')}</lastmod>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>{base_url}/search.html</loc>
        <lastmod>{datetime.now().strftime('%Y-%m-%d')}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>'''
    
    for tool in tools:
        sitemap += f'''
    <url>
        <loc>{base_url}/{tool['slug']}/</loc>
        <lastmod>{tool['lastmod']}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
    </url>'''
    
    sitemap += '\n</urlset>'
    
    # Write sitemap
    with open(script_dir / 'sitemap.xml', 'w', encoding='utf-8') as f:
        f.write(sitemap)
    
    print(f"Generated sitemap.xml with {len(tools)} tools")

if __name__ == '__main__':
    create_sitemap()

