/**
 * Mermaid Diagram Converter for Google Docs
 *
 * This Google Apps Script extension automatically detects Mermaid diagram code
 * in Google Docs and converts it to PNG images using the Mermaid.ink API.
 *
 * Inspired by: https://github.com/mermaid-js/mermaid
 */

/**
 * Creates a custom menu when the document opens
 */
function onOpen() {
  DocumentApp.getUi()
    .createMenu('Mermaid Converter')
    .addItem('Convert All Diagrams', 'convertAllMermaidDiagrams')
    .addItem('Convert Selected Diagram', 'convertSelectedMermaidDiagram')
    .addSeparator()
    .addItem('Help', 'showHelp')
    .addToUi();
}

/**
 * Automatically runs when the document is opened
 * Can be configured as an installable trigger
 */
function onDocumentLoad() {
  // Optionally auto-convert on load
  // Uncomment the next line if you want automatic conversion
  // convertAllMermaidDiagrams();
}

/**
 * Displays help information
 */
function showHelp() {
  const helpText = `
MERMAID DIAGRAM CONVERTER

How to use:
1. Write your Mermaid diagram code in the document
2. Wrap it with markers: <<<mermaid and mermaid>>>
3. Click "Mermaid Converter" > "Convert All Diagrams"

Example:
<<<mermaid
graph TD
    A[Start] --> B{Is it?}
    B -->|Yes| C[OK]
    B -->|No| D[End]
mermaid>>>

Supported diagram types:
- Flowcharts (graph)
- Sequence diagrams (sequenceDiagram)
- Class diagrams (classDiagram)
- State diagrams (stateDiagram)
- Gantt charts (gantt)
- Pie charts (pie)
- And many more!

Visit: https://mermaid.js.org for syntax reference
`;

  DocumentApp.getUi().alert('Mermaid Diagram Converter', helpText, DocumentApp.getUi().ButtonSet.OK);
}

/**
 * Converts all Mermaid diagrams found in the document
 */
function convertAllMermaidDiagrams() {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  const ui = DocumentApp.getUi();

  try {
    // Find all Mermaid code blocks
    const diagrams = findMermaidDiagrams(body);

    if (diagrams.length === 0) {
      ui.alert('No Diagrams Found',
        'No Mermaid diagrams found. Please wrap your diagrams with <<<mermaid and mermaid>>>',
        ui.ButtonSet.OK);
      return;
    }

    let successCount = 0;
    let failCount = 0;

    // Process diagrams in reverse order to maintain position integrity
    for (let i = diagrams.length - 1; i >= 0; i--) {
      const diagram = diagrams[i];

      try {
        convertDiagramToImage(body, diagram);
        successCount++;
      } catch (e) {
        Logger.log('Error converting diagram: ' + e.toString());
        failCount++;
      }
    }

    const message = `Conversion complete!\n\nSuccessful: ${successCount}\nFailed: ${failCount}`;
    ui.alert('Mermaid Converter', message, ui.ButtonSet.OK);

  } catch (e) {
    ui.alert('Error', 'An error occurred: ' + e.toString(), ui.ButtonSet.OK);
    Logger.log('Error in convertAllMermaidDiagrams: ' + e.toString());
  }
}

/**
 * Converts the currently selected Mermaid diagram
 */
function convertSelectedMermaidDiagram() {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  const ui = DocumentApp.getUi();
  const selection = doc.getSelection();

  if (!selection) {
    ui.alert('No Selection', 'Please select a Mermaid diagram to convert.', ui.ButtonSet.OK);
    return;
  }

  try {
    const elements = selection.getRangeElements();

    // Find Mermaid code in selection
    let found = false;
    for (const element of elements) {
      const text = element.getElement().asText();
      const content = text.getText();

      if (content.includes('<<<mermaid') || content.includes('mermaid>>>')) {
        const diagrams = findMermaidDiagrams(body);

        for (const diagram of diagrams) {
          if (diagram.startIndex <= text.getStartOffset() &&
              diagram.endIndex >= text.getEndOffset()) {
            convertDiagramToImage(body, diagram);
            found = true;
            ui.alert('Success', 'Diagram converted successfully!', ui.ButtonSet.OK);
            return;
          }
        }
      }
    }

    if (!found) {
      ui.alert('No Diagram',
        'No Mermaid diagram found in selection. Make sure it\'s wrapped with <<<mermaid and mermaid>>>',
        ui.ButtonSet.OK);
    }

  } catch (e) {
    ui.alert('Error', 'An error occurred: ' + e.toString(), ui.ButtonSet.OK);
    Logger.log('Error in convertSelectedMermaidDiagram: ' + e.toString());
  }
}

/**
 * Finds all Mermaid diagrams in the document body
 * @param {GoogleAppsScript.Document.Body} body - The document body
 * @return {Array<Object>} Array of diagram objects with code and position info
 */
function findMermaidDiagrams(body) {
  const text = body.getText();
  const diagrams = [];

  // Pattern to match <<<mermaid ... mermaid>>>
  const startMarker = '<<<mermaid';
  const endMarker = 'mermaid>>>';

  let searchIndex = 0;

  while (searchIndex < text.length) {
    const startIndex = text.indexOf(startMarker, searchIndex);

    if (startIndex === -1) {
      break;
    }

    const endIndex = text.indexOf(endMarker, startIndex + startMarker.length);

    if (endIndex === -1) {
      // Incomplete diagram, skip
      searchIndex = startIndex + 1;
      continue;
    }

    const codeStart = startIndex + startMarker.length;
    const codeEnd = endIndex;
    const code = text.substring(codeStart, codeEnd).trim();

    diagrams.push({
      code: code,
      startIndex: startIndex,
      endIndex: endIndex + endMarker.length,
      fullText: text.substring(startIndex, endIndex + endMarker.length)
    });

    searchIndex = endIndex + endMarker.length;
  }

  return diagrams;
}

/**
 * Converts a Mermaid diagram to an image and replaces it in the document
 * @param {GoogleAppsScript.Document.Body} body - The document body
 * @param {Object} diagram - The diagram object with code and position
 */
function convertDiagramToImage(body, diagram) {
  // Generate PNG using Mermaid.ink API
  const imageBlob = generateMermaidImage(diagram.code);

  if (!imageBlob) {
    throw new Error('Failed to generate image from Mermaid code');
  }

  // Find the element containing the diagram
  const rangeBuilder = DocumentApp.getActiveDocument().newRange();
  const searchResult = body.findText(diagram.fullText);

  if (searchResult) {
    const element = searchResult.getElement();
    const parent = element.getParent();
    const childIndex = parent.getChildIndex(element);

    // Insert the image before the text element
    let insertedImage;

    if (parent.getType() === DocumentApp.ElementType.BODY_SECTION) {
      insertedImage = parent.asBody().insertInlineImage(childIndex, imageBlob);
    } else if (parent.getType() === DocumentApp.ElementType.PARAGRAPH) {
      // If it's in a paragraph, insert after the paragraph
      const bodyParent = parent.getParent();
      const parentIndex = bodyParent.getChildIndex(parent);
      insertedImage = bodyParent.asParagraph() ?
        bodyParent.insertInlineImage(parentIndex + 1, imageBlob) :
        body.insertInlineImage(bodyParent.getChildIndex(parent) + 1, imageBlob);
    } else {
      insertedImage = body.insertInlineImage(0, imageBlob);
    }

    // Remove the original text
    if (element.getType() === DocumentApp.ElementType.TEXT) {
      const textElement = element.asText();
      const elementText = textElement.getText();
      const diagramIndex = elementText.indexOf(diagram.fullText);

      if (diagramIndex !== -1) {
        textElement.deleteText(diagramIndex, diagramIndex + diagram.fullText.length - 1);

        // If the element is now empty, remove it
        if (textElement.getText().trim() === '') {
          element.removeFromParent();
        }
      }
    }

    // Add some spacing
    const paragraph = insertedImage.getParent().asParagraph();
    paragraph.setSpacingAfter(10);
    paragraph.setSpacingBefore(10);
  }
}

/**
 * Generates a PNG image from Mermaid code using Mermaid.ink API
 * @param {string} mermaidCode - The Mermaid diagram code
 * @return {GoogleAppsScript.Base.Blob} The image blob or null if failed
 */
function generateMermaidImage(mermaidCode) {
  try {
    // Encode the Mermaid code
    const encodedCode = encodeBase64(mermaidCode);

    // Mermaid.ink API endpoint
    const apiUrl = `https://mermaid.ink/img/${encodedCode}?type=png&bgColor=white`;

    Logger.log('Fetching image from: ' + apiUrl);

    // Fetch the image
    const response = UrlFetchApp.fetch(apiUrl, {
      method: 'get',
      muteHttpExceptions: true
    });

    if (response.getResponseCode() !== 200) {
      Logger.log('Failed to fetch image. Status: ' + response.getResponseCode());
      Logger.log('Response: ' + response.getContentText());
      return null;
    }

    const blob = response.getBlob();
    blob.setName('mermaid_diagram.png');

    return blob;

  } catch (e) {
    Logger.log('Error generating Mermaid image: ' + e.toString());
    return null;
  }
}

/**
 * Encodes text to Base64 (URL-safe)
 * @param {string} text - The text to encode
 * @return {string} Base64 encoded string
 */
function encodeBase64(text) {
  // Use Utilities.base64Encode for standard base64
  const encoded = Utilities.base64Encode(text, Utilities.Charset.UTF_8);

  // Make it URL-safe (replace +/= with -_~)
  return encoded
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '~');
}

/**
 * Alternative: Generate SVG instead of PNG
 * @param {string} mermaidCode - The Mermaid diagram code
 * @return {GoogleAppsScript.Base.Blob} The SVG blob or null if failed
 */
function generateMermaidSVG(mermaidCode) {
  try {
    const encodedCode = encodeBase64(mermaidCode);
    const apiUrl = `https://mermaid.ink/svg/${encodedCode}`;

    const response = UrlFetchApp.fetch(apiUrl, {
      method: 'get',
      muteHttpExceptions: true
    });

    if (response.getResponseCode() !== 200) {
      return null;
    }

    const blob = response.getBlob();
    blob.setName('mermaid_diagram.svg');

    return blob;

  } catch (e) {
    Logger.log('Error generating Mermaid SVG: ' + e.toString());
    return null;
  }
}
