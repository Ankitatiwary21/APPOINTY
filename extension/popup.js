// Load saved userId from storage
chrome.storage.sync.get(['userId'], (result) => {
  if (result.userId) {
    document.getElementById('userId').value = result.userId;
  }
});

document.getElementById('saveBtn').addEventListener('click', async () => {
  const saveBtn = document.getElementById('saveBtn');
  const statusDiv = document.getElementById('status');
  const userIdInput = document.getElementById('userId');
  const typeSelect = document.getElementById('type');

  // Disable button and show loading state
  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';
  statusDiv.className = 'status';
  statusDiv.style.display = 'none';

  try {
    // Get the current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Execute script to get selected text from the page
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const selection = window.getSelection().toString();
        // If no text is selected, try to get the main content
        if (!selection) {
          // Try to get article content or main text
          const article = document.querySelector('article');
          const main = document.querySelector('main');
          const body = document.body;

          if (article) {
            return article.innerText;
          } else if (main) {
            return main.innerText;
          } else {
            // Get first 500 characters of body text
            return body.innerText.substring(0, 500);
          }
        }
        return selection;
      }
    });

    const selectedText = results[0].result;
    const userId = userIdInput.value.trim();
    const type = typeSelect.value;

    // Save userId to storage for future use
    if (userId) {
      chrome.storage.sync.set({ userId });
    }

    // Prepare data to send
    const data = {
      title: tab.title,
      url: tab.url,
      text: selectedText,
      type: type
    };

    // Only add userId if provided
    if (userId) {
      data.userId = userId;
    }

    // Send to API
    const response = await fetch('http://localhost:5000/api/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      statusDiv.className = 'status success';
      statusDiv.textContent = '✓ Saved successfully!';
      statusDiv.style.display = 'block';

      // Close popup after 1.5 seconds
      setTimeout(() => {
        window.close();
      }, 1500);
    } else {
      throw new Error(result.message || 'Failed to save');
    }

  } catch (error) {
    console.error('Error saving content:', error);
    statusDiv.className = 'status error';
    statusDiv.textContent = `✗ Error: ${error.message}`;
    statusDiv.style.display = 'block';
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Save to Synapse';
  }
});
