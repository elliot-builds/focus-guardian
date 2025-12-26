#!/bin/bash
# Create simple colored placeholder icons

# Create 16x16 icon
convert -size 16x16 xc:'#667eea' -fill white -pointsize 12 -gravity center -annotate +0+0 "B" icon16.png 2>/dev/null

# Create 48x48 icon
convert -size 48x48 xc:'#667eea' -fill white -pointsize 36 -gravity center -annotate +0+0 "B" icon48.png 2>/dev/null

# Create 128x128 icon
convert -size 128x128 xc:'#667eea' -fill white -pointsize 96 -gravity center -annotate +0+0 "B" icon128.png 2>/dev/null

echo "Icons created successfully"
