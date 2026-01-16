// content.js

let lastUrl = '';

function createDynamicHTML(url) {
  return `<h3>Microsoft Teams</h3><p><b><u><a href="${url}" target="_blank">Join the meeting</a></u></b></p><p>If you experience any issues connecting to the interview, please reach out to your recruiter directly.</p><p><b>Interview Reminders:</b></p><ul><li>Create an agenda and be prepared</li><li>Be on time</li><li>Avoid bias</li><li>Turn cameras on and be in a well-lit area for virtual interviews</li><li>Ask candidate if they have any questions</li><li>Complete interview feedback task within 48 hours of interview</li></ul>`;
}

async function copyToClipboard(text) {
  try {
    const richTextContent = document.querySelector('[data-automation-id="richTextContent"]');
    if (richTextContent) {
      richTextContent.innerHTML = '';
    }

    await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([text], { type: 'text/html' }) })]);
    showNotification('Dynamic interview text copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy', err);
  }
}

function showNotification(message) {
  let notif = document.createElement('div');
  notif.textContent = message;
  notif.style.position = 'fixed';
  notif.style.top = '50%';
  notif.style.left = '50%';
  notif.style.transform = 'translate(-50%, -50%)';
  notif.style.background = '#4caf50';
  notif.style.blockSize = '20px';
  notif.style.color = 'white';
  notif.style.fontSize = '16px';
    notif.style.padding = '10px 20px';
  notif.style.borderRadius = '20px';
  notif.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
  notif.style.zIndex = 10000;
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.remove();
  }, 5000);
}

function checkForUrl() {
  const promptOption = document.querySelector('[data-automation-id="promptOption"]');
  if (promptOption) {
    const urlRegex = /(https?:\/\/[\w\d./?=#%&_-]+)/gi;
    const match = promptOption.textContent.match(urlRegex);
    if (match && match[0] && match[0] !== lastUrl) {
      lastUrl = match[0];
      const dynamicHTML = createDynamicHTML(lastUrl);
      copyToClipboard(dynamicHTML);
    }
  }
}

setInterval(checkForUrl, 1000);
