/*
  FinTrack - AI Assistant Chat Controller
  Renders message threads, suggested prompts chips, and context-aware responses.
*/

import { getAppState, getDashboardStats } from './data.js';
import { formatCurrency } from './dashboard.js';

let messagesList = []; // Persist chat logs in-memory during active tab session

const renderAiView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); height: calc(100vh - 120px); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div>
        <h1 class="text-h1">AI Assistant</h1>
        <p class="text-secondary-color" style="margin-top: 4px;">Get instant insights and suggestions from your financial guide</p>
      </div>

      <!-- CHAT CONSOLE SHELL -->
      <div class="chat-container">
        
        <!-- Messages Board -->
        <div class="chat-messages" id="chat-messages-board">
          <!-- Dynamically filled with bubbles -->
        </div>

        <!-- Simulated Typing Dots Indicator -->
        <div id="chat-typing-row" class="chat-bubble chat-bubble-ai" style="display: none; align-self: flex-start; margin: 0 var(--spacing-lg) var(--spacing-md); width: auto; padding: 10px 16px;">
          <div class="typing-indicator">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
          </div>
        </div>

        <!-- Suggested Prompt Chips -->
        <div class="chat-suggestions" id="chat-prompt-chips">
          <span class="suggestion-chip" data-prompt="How much did I spend this month?">How much did I spend this month?</span>
          <span class="suggestion-chip" data-prompt="What's my biggest expense category?">What's my biggest expense category?</span>
          <span class="suggestion-chip" data-prompt="Give me a savings tip.">Give me a savings tip.</span>
          <span class="suggestion-chip" data-prompt="What is my total account balance?">What's my total account balance?</span>
        </div>

        <!-- Input control panel -->
        <div class="chat-input-panel">
          <button id="chat-voice-btn" class="icon-btn" title="Voice Input" style="color: var(--text-secondary);">
            <i data-lucide="mic"></i>
          </button>
          <input type="text" id="chat-text-input" class="form-control" placeholder="Ask about your balance, budgets, or savings trends..." autocomplete="off">
          <button id="chat-send-btn" class="btn btn-primary" style="padding: 10px 16px;">
            <i data-lucide="send" style="width: 16px; height: 16px;"></i>
          </button>
        </div>

      </div>

    </div>
  `;

  const board = document.getElementById('chat-messages-board');
  const input = document.getElementById('chat-text-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const voiceBtn = document.getElementById('chat-voice-btn');
  const chipContainer = document.getElementById('chat-prompt-chips');

  // --- Render Message Logs ---
  const renderMessages = () => {
    if (messagesList.length === 0) {
      board.innerHTML = `
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: var(--text-muted); gap: var(--spacing-sm); padding: var(--spacing-xl);">
          <i data-lucide="bot" style="width: 48px; height: 48px; color: var(--color-primary-blue);"></i>
          <h3 class="text-h3" style="color: var(--text-headings);">FinTrack Intelligence</h3>
          <p class="text-sm text-secondary-color" style="max-width: 400px;">
            I can analyze your transactions registry, card limits, savings rates, and help optimize budgets. Try one of the suggested prompts below to start!
          </p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    board.innerHTML = messagesList.map(msg => `
      <div class="chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}">
        <p style="font-size: 13px; font-weight: ${msg.sender === 'user' ? '500' : '400'};">${msg.text}</p>
      </div>
    `).join("");

    // Auto scroll bottom
    board.scrollTop = board.scrollHeight;
  };

  renderMessages();

  // --- Send Message Trigger ---
  const handleSendMessage = (userText) => {
    if (!userText.trim()) return;

    // 1. Add User Bubble
    messagesList.push({ sender: 'user', text: userText });
    renderMessages();
    input.value = "";
    chipContainer.style.display = 'none'; // Hide suggestion chips after conversation starts

    // 2. Show Typing Indicator
    const typingRow = document.getElementById('chat-typing-row');
    typingRow.style.display = 'flex';
    board.scrollTop = board.scrollHeight;

    // 3. Process AI Response (simulated timeout)
    setTimeout(() => {
      typingRow.style.display = 'none';
      
      const aiResponseText = processMockQuery(userText);
      messagesList.push({ sender: 'ai', text: aiResponseText });
      
      renderMessages();
    }, 1200);
  };

  // Click / Enter binds
  sendBtn.onclick = () => handleSendMessage(input.value);
  input.onkeydown = (e) => {
    if (e.key === 'Enter') handleSendMessage(input.value);
  };

  // Bind prompt chips clicks
  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.onclick = () => {
      const prompt = chip.getAttribute('data-prompt');
      handleSendMessage(prompt);
    };
  });

  // --- Speech Input Handler ---
  voiceBtn.onclick = () => {
    // Check Speech Recognition support in browser
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      window.app.showToast("Voice Input Unsupported", "Your browser does not support Speech Recognition APIs.", "warning");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    voiceBtn.style.color = "var(--color-danger-red)";
    voiceBtn.classList.add('skeleton'); // Shimmer background to show listening state
    window.app.showToast("Listening...", "Say something like 'What is my current balance?'", "info");

    recognition.start();

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      input.value = speechResult;
      window.app.showToast("Voice Recognized", `Parsed: "${speechResult}"`, "success");
    };

    recognition.onerror = () => {
      window.app.showToast("Voice Input Error", "Unable to capture audio command.", "error");
    };

    recognition.onend = () => {
      voiceBtn.style.color = "var(--text-secondary)";
      voiceBtn.classList.remove('skeleton');
    };
  };

  if (window.lucide) window.lucide.createIcons();
};

// --- Mock AI Parser Engine ---
const processMockQuery = (query) => {
  const q = query.toLowerCase();
  const state = getAppState();
  const stats = getDashboardStats();
  const currency = state.user.currency || 'INR';

  // 1. Balance queries
  if (q.includes('balance') || q.includes('how much money') || q.includes('net worth')) {
    return `Your net balance across all linked bank accounts is **${formatCurrency(stats.totalBalance, currency)}**. This includes HDFC Bank, ICICI Bank, and State Bank of India deposits.`;
  }

  // 2. Spending queries
  if (q.includes('spend') || q.includes('spending') || q.includes('expense') || q.includes('expenses')) {
    // Calculate category spending breakdown
    const foodSpent = state.budgets["Food & Grocery"] ? state.budgets["Food & Grocery"].spent : 0;
    const housingSpent = state.budgets["Housing"] ? state.budgets["Housing"].spent : 0;
    
    return `You have spent **${formatCurrency(stats.currentExpenses, currency)}** this month. Your largest expenditures are in **Housing** (Rent utilities: **${formatCurrency(housingSpent, currency)}**) and **Food & Grocery** (**${formatCurrency(foodSpent, currency)}**).`;
  }

  // 3. Savings tips queries
  if (q.includes('saving') || q.includes('savings') || q.includes('tip') || q.includes('tips') || q.includes('grow')) {
    return `Your monthly savings rate is currently **${((stats.currentSavings / stats.currentIncome) * 100).toFixed(0)}%**. To optimize further:
    \n1. You are close to your limit in **Entertainment** limits (Spent 92%). Reduce leisure spending by ₹1,000.
    \n2. Redirect ₹15,000 from SBI savings account to a high-yield mutual fund or recurring deposit.`;
  }

  // 4. Comparison queries
  if (q.includes('compare') || q.includes('last month') || q.includes('growth')) {
    return `Compared to last month:
    \n- **Inflow (Income)** is up by **+12.3%** due to recent Freelance Design milestones.
    \n- **Outflow (Expenses)** decreased by **-2.1%**.
    \n- Net savings increased by **+8.5%**. This represents positive financial health!`;
  }

  // 5. Budget queries
  if (q.includes('budget') || q.includes('limit') || q.includes('limits')) {
    let budgetSummaries = [];
    Object.entries(state.budgets).forEach(([name, b]) => {
      const pct = (b.spent / b.limit) * 100;
      budgetSummaries.push(`\n- **${name}**: ${formatCurrency(b.spent, currency)} / ${formatCurrency(b.limit, currency)} (${pct.toFixed(0)}%)`);
    });
    return `Here are your monthly category budget usages:${budgetSummaries.join("")}`;
  }

  // General fallback
  return `I am your FinTrack AI companion. I have access to your bank transactions and budgets registers.
  \nTry asking me:
  \n- *"What is my total account balance?"*
  \n- *"How much did I spend this month?"*
  \n- *"Give me a savings tip."*
  \n- *"Compare this month to last month."*`;
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderAiView = renderAiView;
export default renderAiView;
