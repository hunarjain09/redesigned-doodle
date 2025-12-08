# Mermaid Diagram Converter for Google Docs

A Google Apps Script extension that automatically detects Mermaid diagram code in Google Docs and converts it to PNG images.

Inspired by [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid)

## Features

- 🎨 Convert Mermaid diagrams to PNG images directly in Google Docs
- 🔄 Automatic detection and conversion of diagram code blocks
- 📊 Supports all Mermaid diagram types:
  - Flowcharts
  - Sequence diagrams
  - Class diagrams
  - State diagrams
  - Gantt charts
  - Pie charts
  - Git graphs
  - User journey diagrams
  - And more!
- 🎯 Simple marker syntax for easy diagram identification
- 🖱️ User-friendly menu interface
- ⚡ Powered by [Mermaid.ink API](https://mermaid.ink)

## Installation

### Method 1: Using Google Apps Script (Recommended)

1. Open your Google Doc
2. Click **Extensions** > **Apps Script**
3. Delete any code in the script editor
4. Copy the contents of `Code.gs` from this repository
5. Paste it into the script editor
6. Save the project (name it "Mermaid Converter")
7. Close the script editor and refresh your Google Doc
8. You should now see a "Mermaid Converter" menu

### Method 2: Clone and Deploy

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/redesigned-doodle.git
   ```

2. Install [clasp](https://github.com/google/clasp) (Google Apps Script CLI):
   ```bash
   npm install -g @google/clasp
   ```

3. Login to clasp:
   ```bash
   clasp login
   ```

4. Create a new Google Apps Script project:
   ```bash
   clasp create --type docs --title "Mermaid Converter"
   ```

5. Push the code:
   ```bash
   clasp push
   ```

6. Open the script in your browser:
   ```bash
   clasp open
   ```

## Usage

### Step 1: Write Your Mermaid Diagram

In your Google Doc, write your Mermaid diagram code wrapped with special markers:

```
<<<mermaid
graph TD
    A[Start] --> B{Is it?}
    B -->|Yes| C[OK]
    B -->|No| D[End]
mermaid>>>
```

**Important:** Use `<<<mermaid` to start and `mermaid>>>` to end your diagram code block.

### Step 2: Convert the Diagram

Click on the **Mermaid Converter** menu in your Google Doc and select:
- **Convert All Diagrams** - Converts all Mermaid diagrams in the document
- **Convert Selected Diagram** - Converts only the selected diagram

### Step 3: Done!

The diagram code will be replaced with a PNG image.

## Examples

See the `EXAMPLES.md` file for detailed examples of different diagram types.

### Flowchart Example

```
<<<mermaid
graph LR
    A[Square Rect] --> B((Circle))
    A --> C(Round Rect)
    B --> D{Rhombus}
    C --> D
mermaid>>>
```

### Sequence Diagram Example

```
<<<mermaid
sequenceDiagram
    Alice->>John: Hello John, how are you?
    John-->>Alice: Great!
    Alice-)John: See you later!
mermaid>>>
```

### Gantt Chart Example

```
<<<mermaid
gantt
    title A Gantt Diagram
    dateFormat  YYYY-MM-DD
    section Section
    A task           :a1, 2025-01-01, 30d
    Another task     :after a1, 20d
mermaid>>>
```

### Pie Chart Example

```
<<<mermaid
pie title Pets adopted by volunteers
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
mermaid>>>
```

## How It Works

1. **Detection**: The script searches for text wrapped with `<<<mermaid` and `mermaid>>>` markers
2. **Encoding**: The Mermaid code is encoded in Base64 (URL-safe format)
3. **API Call**: The encoded code is sent to [Mermaid.ink API](https://mermaid.ink)
4. **Image Generation**: The API returns a PNG image of the rendered diagram
5. **Replacement**: The code block is replaced with the generated image in the document

## Configuration

### Change Background Color

In `Code.gs`, modify the `generateMermaidImage` function:

```javascript
// White background (default)
const apiUrl = `https://mermaid.ink/img/${encodedCode}?type=png&bgColor=white`;

// Transparent background
const apiUrl = `https://mermaid.ink/img/${encodedCode}?type=png&bgColor=transparent`;

// Custom hex color
const apiUrl = `https://mermaid.ink/img/${encodedCode}?type=png&bgColor=f0f0f0`;
```

### Use SVG Instead of PNG

Replace the `generateMermaidImage` call with `generateMermaidSVG` in the `convertDiagramToImage` function.

### Auto-Convert on Document Load

Uncomment this line in the `onDocumentLoad` function:

```javascript
// convertAllMermaidDiagrams();
```

Then set up an installable trigger:
1. Open the script editor
2. Click the clock icon (Triggers)
3. Add a new trigger
4. Choose `onDocumentLoad` function
5. Select "On open" event

## Troubleshopermissions

### Permission Denied

When first running the script, Google will ask for permissions:
- Read and modify your Google Docs
- Connect to external services (Mermaid.ink API)

Click "Allow" to grant these permissions.

### Diagram Not Converting

1. Make sure your diagram is properly wrapped with `<<<mermaid` and `mermaid>>>`
2. Check that your Mermaid syntax is correct at [Mermaid Live Editor](https://mermaid.live)
3. View the script logs: **Extensions** > **Apps Script** > **Execution log**

### API Rate Limits

Mermaid.ink is a free service. If you're converting many diagrams, you may hit rate limits. Wait a few minutes and try again.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Resources

- [Mermaid.js Documentation](https://mermaid.js.org)
- [Mermaid Live Editor](https://mermaid.live) - Test your diagrams
- [Mermaid.ink API](https://mermaid.ink) - The rendering service we use
- [Google Apps Script Documentation](https://developers.google.com/apps-script)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- [Mermaid.js](https://github.com/mermaid-js/mermaid) - The amazing diagramming library
- [Mermaid.ink](https://mermaid.ink) - Free Mermaid rendering API
- All contributors and users of this extension

## Support

If you encounter any issues or have questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review the [Mermaid documentation](https://mermaid.js.org)
3. Open an issue in this repository
