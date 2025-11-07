// content.js — injected into Gmail
// Add a floating AI Reply button when viewing a message

const INSERT_BUTTON_ID = 'ai-reply-btn-v1';

function findReplyInsertPoint() {
  // Gmail DOM is complex and can change. This is a best-effort selector.
  // We look for the reply toolbar area in an open conversation.
  const composeArea = document.querySelector("div[aria-label='Reply']")
    || document.querySelector("div[aria-label='Message Body']");
  return composeArea;
}

function getVisibleEmailBody() {
  // This tries to select the email body text from Gmail's displayed message.
  // Adapt selectors if Gmail updates layout.
  const emailNode = document.querySelector('.ii.gt'); // common Gmail content class
  if (emailNode) return emailNode.innerText;
  // fallback: try other selectors
  const alt = document.querySelector('[role="main"] .adn .a3s');
  return alt ? alt.innerText : '';
}

function getVisibleSubject() {
  const subj = document.querySelector('h2.hP');
  return subj ? subj.innerText : document.title || '';
}

async function handleAIReplyClick(e) {
  e.preventDefault();
  const emailText = getVisibleEmailBody();
  const subject = getVisibleSubject();

  if (!emailText) {
    alert('Could not read email body. Try opening the message thread fully.');
    return;
  }

  try {
    const resp = await fetch('http://localhost:8000/generate-reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, email: emailText })
    });

    if (!resp.ok) throw new Error(`Status ${resp.status}`);
    const data = await resp.json();

    // Insert into Gmail reply compose box. Attempt a few selectors.
    const composeBox = document.querySelector("div[aria-label='Message Body']")
      || document.querySelector("div[aria-label='Reply']")
      || document.querySelector("div[role='textbox']");

    if (!composeBox) {
      alert('Could not find compose box to insert reply.');
      return;
    }

    // Some compose boxes are contenteditable. Use innerText when possible.
    composeBox.focus();
    // For contenteditable, set innerText/textContent
    if (composeBox.isContentEditable) {
      composeBox.innerText = data.reply;
    } else {
      // Fallback: try to find a textarea inside
      const ta = composeBox.querySelector('textarea');
      if (ta) ta.value = data.reply;
      else composeBox.innerText = data.reply;
    }

    // optional: send a log to background
    chrome.runtime.sendMessage({ type: 'LOG', payload: 'Inserted AI reply' });
  } catch (err) {
    console.error('AI reply failed', err);
    alert('AI backend error: ' + err.message);
  }
}

function createButton() {
  if (document.getElementById(INSERT_BUTTON_ID)) return;
  const insertPoint = findReplyInsertPoint();
  if (!insertPoint) return;

  const btn = document.createElement('button');
  btn.id = INSERT_BUTTON_ID;
  btn.innerText = '🤖 AI Reply';
  btn.style.margin = '6px';
  btn.className = 'ai-reply-extension-button';
  btn.addEventListener('click', handleAIReplyClick);

  // Insert button at top of reply area
  insertPoint.parentNode.insertBefore(btn, insertPoint);
}

// MutationObserver to detect Gmail navigation & dynamic content
const observer = new MutationObserver(() => {
  createButton();
});

observer.observe(document.body, { childList: true, subtree: true });

// Initial attempt
setTimeout(createButton, 2000);