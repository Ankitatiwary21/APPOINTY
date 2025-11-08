# Save to Synapse - Chrome Extension

A minimal Chrome extension to save web content to your Synapse app.

## Features
- Save current page title and URL
- Capture selected text or auto-extract page content
- Choose content type (article, note, link, image)
- Optional User ID for personalized saves
- Instant feedback on save status

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `extension` folder from this project
5. The extension icon will appear in your toolbar

## Adding an Icon (Optional)

For a custom icon, add a `icon.png` file (128x128 pixels) to the extension folder.
Or download a free icon and name it `icon.png`.

## Usage

1. Navigate to any webpage
2. (Optional) Select text you want to save
3. Click the extension icon in Chrome toolbar
4. Enter your User ID (optional - saved for future use)
5. Select content type
6. Click "Save to Synapse"
7. Content is saved to your Synapse app!

## API Endpoint

The extension sends data to:
- `POST http://localhost:5000/api/`

Make sure your Synapse backend server is running on port 5000.

## Data Sent

```json
{
  "userId": "optional-user-id",
  "title": "Page Title",
  "url": "https://example.com",
  "text": "Selected or extracted text content",
  "type": "article"
}
```

## Notes

- User ID is optional and stored locally for convenience
- If no text is selected, the extension tries to extract main content
- The extension auto-closes 1.5 seconds after successful save
