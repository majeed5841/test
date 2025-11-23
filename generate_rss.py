#!/usr/bin/env python3
"""Generate RSS feed for all tools"""

import os
import json
from pathlib import Path
from datetime import datetime

def create_rss():
    """Generate RSS feed"""
    base_url = "https://divinetoolshub.com"
    tools = []
    
    # Find all tool directories
    script_dir = Path(__file__).parent
    for tool_dir in script_dir.iterdir():
        if tool_dir.is_dir() and (tool_dir / 'metadata.json').exists():
            with open(tool_dir / 'metadata.json', 'r') as f:
                metadata = json.load(f)
                tools.append(metadata)
    
    # Sort by title
    tools.sort(key=lambda x: x['title'])
    
    # Generate RSS
    rss = f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
        <title>Divine Tools Hub</title>
        <link>{base_url}</link>
        <description>216 Free Astrology & Spiritual Tools</description>
        <language>en-us</language>
        <lastBuildDate>{datetime.now().strftime('%a, %d %b %Y %H:%M:%S %z')}</lastBuildDate>
        <atom:link href="{base_url}/rss.xml" rel="self" type="application/rss+xml"/>
        
'''
    
    for tool in tools[:50]:  # Latest 50 tools
        rss += f'''        <item>
            <title>{tool['title']}</title>
            <link>{base_url}/{tool['slug']}/</link>
            <description>{tool['description']}</description>
            <category>{tool['category']}</category>
            <guid>{base_url}/{tool['slug']}/</guid>
        </item>
'''
    
    rss += '''    </channel>
</rss>'''
    
    # Write RSS
    with open(script_dir / 'rss.xml', 'w', encoding='utf-8') as f:
        f.write(rss)
    
    print(f"Generated rss.xml with {len(tools)} tools")

if __name__ == '__main__':
    create_rss()

