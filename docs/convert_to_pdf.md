# Converting Documentation to PDF

This guide provides multiple methods to convert `Apple_SignIn_Firebase_Production_Setup_Guide.md` to PDF format.

## Method 1: Using Markdown to PDF (Node.js - Recommended)

### Installation
```bash
npm install -g md-to-pdf
```

### Conversion
```bash
cd docs
md-to-pdf Apple_SignIn_Firebase_Production_Setup_Guide.md --pdf-options '{"format": "A4", "margin": {"top": "20mm", "right": "15mm", "bottom": "20mm", "left": "15mm"}}'
```

## Method 2: Using Pandoc (Cross-platform)

### Installation
**Windows:**
- Download from: https://pandoc.org/installing.html
- Or use Chocolatey: `choco install pandoc`

**Mac:**
```bash
brew install pandoc
```

**Linux:**
```bash
sudo apt-get install pandoc
```

### Conversion
```bash
cd docs
pandoc Apple_SignIn_Firebase_Production_Setup_Guide.md -o Apple_SignIn_Firebase_Production_Setup_Guide.pdf --pdf-engine=xelatex -V geometry:margin=1in
```

## Method 3: Using Online Tools

1. Open the Markdown file in a text editor
2. Copy the content
3. Use one of these online converters:
   - [Markdown to PDF](https://www.markdowntopdf.com/)
   - [Dillinger](https://dillinger.io/) → Export as PDF
   - [StackEdit](https://stackedit.io/) → Export as PDF

## Method 4: Using VS Code Extension

1. Install VS Code extension: "Markdown PDF"
2. Open `Apple_SignIn_Firebase_Production_Setup_Guide.md`
3. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
4. Type "Markdown PDF: Export (pdf)"
5. Select the command
6. PDF will be generated in the same directory

## Method 5: Browser Print to PDF (Simplest)

1. Open the Markdown file in GitHub (if pushed to repo) or use a Markdown previewer
2. Press `Ctrl+P` (Windows) or `Cmd+P` (Mac)
3. Select "Save as PDF" as the destination
4. Adjust margins and settings
5. Click "Save"

## Recommended: Using Node.js md-to-pdf

This is the most reliable method and produces high-quality PDFs.

### Full Command with Options
```bash
md-to-pdf Apple_SignIn_Firebase_Production_Setup_Guide.md \
  --pdf-options '{
    "format": "A4",
    "margin": {
      "top": "20mm",
      "right": "15mm",
      "bottom": "20mm",
      "left": "15mm"
    },
    "printBackground": true,
    "displayHeaderFooter": true,
    "headerTemplate": "<div style=\"font-size: 10px; margin-left: 1cm;\">Apple Sign-In Firebase Production Setup Guide</div>",
    "footerTemplate": "<div style=\"font-size: 10px; margin-left: 1cm;\">Page <span class=\"pageNumber\"></span> of <span class=\"totalPages\"></span></div>"
  }'
```

## Output

The PDF will be saved as:
`docs/Apple_SignIn_Firebase_Production_Setup_Guide.pdf`
