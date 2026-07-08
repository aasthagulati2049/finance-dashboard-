/*
  FinTrack - Wallet Controller
  Manages cards deck, Luhn check validation, bank integrations, and card formatting.
*/

import { getAppState, saveAppState, addCard, deleteCard, addLinkedAccount } from './data.js';
import { formatCurrency } from './dashboard.js';
import { showToast, showModal, hideModal } from './app.js';

// --- Luhn Algorithm Validator ---
const validateLuhn = (cardNumber) => {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  
  let sum = 0;
  let shouldDouble = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let val = parseInt(digits.charAt(i));
    if (shouldDouble) {
      val *= 2;
      if (val > 9) val -= 9;
    }
    sum += val;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

const renderWalletView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
        <div>
          <h1 class="text-h1">My Wallet</h1>
          <p class="text-secondary-color" style="margin-top: 4px;">Manage payment cards and linked bank profiles</p>
        </div>
        <button id="wallet-add-card-btn" class="btn btn-primary">
          <i data-lucide="plus"></i>
          <span>Add New Card</span>
        </button>
      </div>

      <!-- CARDS DECK LIST -->
      <section style="display: flex; flex-direction: column; gap: var(--spacing-md);">
        <h3 class="text-h3">Saved Cards</h3>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--spacing-lg);" id="wallet-cards-container">
          <!-- Rendered dynamically -->
        </div>
      </section>

      <!-- LINKED ACCOUNTS SECTION -->
      <section style="display: flex; flex-direction: column; gap: var(--spacing-md); border-top: 1px solid var(--color-border); padding-top: var(--spacing-lg);">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
          <h3 class="text-h3">Linked Bank Accounts</h3>
          <button id="wallet-link-bank-btn" class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;">
            <i data-lucide="link" style="width: 14px; height: 14px;"></i>
            <span>Link Account</span>
          </button>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--spacing-lg);" id="wallet-banks-container">
          <!-- Rendered dynamically -->
        </div>
      </section>

    </div>

    <!-- Link Bank Modal (Self-contained overlay snippet) -->
    <div id="link-bank-modal" class="modal-overlay">
      <div class="modal-panel">
        <div class="modal-header">
          <h3 class="text-h3">Link Bank Account</h3>
          <button class="icon-btn modal-close-btn"><i data-lucide="x"></i></button>
        </div>
        <form id="link-bank-form" class="modal-body">
          <div class="form-group">
            <label class="form-label" for="bank-name-input">Bank Name</label>
            <input type="text" id="bank-name-input" class="form-control" placeholder="e.g. HDFC Bank, Chase" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="bank-type-input">Account Type</label>
            <select id="bank-type-input" class="form-control" required>
              <option value="Savings">Savings Account</option>
              <option value="Checking">Checking Account</option>
              <option value="Salary">Salary Account</option>
              <option value="Investment">Investment Account</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="bank-last4-input">Last 4 Digits</label>
            <input type="text" id="bank-last4-input" class="form-control font-mono" placeholder="4329" maxlength="4" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="bank-balance-input">Initial Balance (₹)</label>
            <input type="number" id="bank-balance-input" class="form-control" step="0.01" placeholder="0.00" required>
          </div>
        </form>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary modal-close-btn">Cancel</button>
          <button type="submit" form="link-bank-form" class="btn btn-primary">Link Account</button>
        </div>
      </div>
    </div>
  `;

  // --- Dynamic Renders ---
  
  // 1. Render Cards
  const renderCardsList = () => {
    const container = document.getElementById('wallet-cards-container');
    if (!container) return;

    const cards = state.cards;

    if (cards.length === 0) {
      container.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
          No saved cards. Click "Add New Card" to save card configurations.
        </div>
      `;
      return;
    }

    container.innerHTML = cards.map(c => `
      <div class="card card-hoverable" style="padding: 0; display: flex; flex-direction: column; overflow: hidden; height: 260px;">
        <!-- Card Preview Body -->
        <div style="flex: 1; padding: var(--spacing-lg); display: flex; align-items: center; justify-content: center; background-color: var(--bg-page);">
          <div class="credit-card card-theme-${c.theme}" style="box-shadow: var(--shadow-md);">
            <div class="card-network">
              <div class="card-chip"></div>
              <span class="card-network-logo">${c.network}</span>
            </div>
            <div class="card-number">•••• •••• •••• ${c.last4}</div>
            <div class="card-holder-info">
              <div>
                <div style="font-size: 8px; opacity: 0.7;">CARD HOLDER</div>
                <div class="card-holder-name">${c.holder}</div>
              </div>
              <div>
                <div style="font-size: 8px; opacity: 0.7; text-align: right;">EXPIRES</div>
                <div class="card-expiry">${c.expiry}</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card Actions Footer -->
        <div style="height: 52px; border-top: 1px solid var(--color-border); padding: 0 var(--spacing-lg); display: flex; align-items: center; justify-content: space-between;">
          <span class="text-sm text-secondary-color" style="font-weight: 500;">Card ending in ${c.last4}</span>
          <button class="icon-btn wallet-delete-card-btn text-danger" data-id="${c.id}" style="width: 32px; height: 32px;" title="Delete Card">
            <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
          </button>
        </div>
      </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind delete clicks
    document.querySelectorAll('.wallet-delete-card-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const confirmMsg = document.getElementById('confirm-message');
        confirmMsg.textContent = "Are you sure you want to permanently delete this payment card?";
        
        showModal('confirm-modal', () => {
          deleteCard(id);
          showToast("Card Removed", "Payment card configuration deleted.", "success");
          renderWalletView();
        });
      };
    });
  };

  renderCardsList();

  // 2. Render Bank Accounts
  const renderBanksList = () => {
    const container = document.getElementById('wallet-banks-container');
    if (!container) return;

    const banks = state.linkedAccounts;

    container.innerHTML = banks.map(b => `
      <div class="card card-hoverable" style="display: flex; gap: var(--spacing-md); align-items: center;">
        <div class="icon-btn" style="width: 48px; height: 48px; background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary-blue); cursor: default; border-radius: var(--radius-md);">
          <i data-lucide="landmark" style="width: 24px; height: 24px;"></i>
        </div>
        <div style="flex: 1;">
          <h4 class="text-h4">${b.bankName}</h4>
          <p class="text-sm text-secondary-color">${b.type} Account •••• ${b.last4}</p>
        </div>
        <div style="text-align: right;">
          <span style="font-weight: 700; font-size: 16px; color: var(--text-headings);">${formatCurrency(b.balance, currency)}</span>
        </div>
      </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
  };

  renderBanksList();

  // --- Bind Actions ---
  document.getElementById('wallet-add-card-btn').onclick = () => showModal('card-modal');
  document.getElementById('wallet-link-bank-btn').onclick = () => showModal('link-bank-modal');

  // Link Bank form submit
  const bankForm = document.getElementById('link-bank-form');
  bankForm.onsubmit = (e) => {
    e.preventDefault();
    const bankName = document.getElementById('bank-name-input').value.trim();
    const type = document.getElementById('bank-type-input').value;
    const last4 = document.getElementById('bank-last4-input').value;
    const balance = document.getElementById('bank-balance-input').value;

    addLinkedAccount(bankName, type, last4, balance);
    hideModal('link-bank-modal');
    showToast("Bank Account Linked", `${bankName} savings balance linked successfully.`, "success");
    renderWalletView();
  };

  // Bind Card Modal formatting and validation listeners
  initCardFormValidators();
};

// --- Add Card form formatting and validation ---
const initCardFormValidators = () => {
  const numInput = document.getElementById('card-num-input');
  const holderInput = document.getElementById('card-holder-input');
  const expiryInput = document.getElementById('card-expiry-input');
  const cvvInput = document.getElementById('card-cvv-input');
  const detectorText = document.getElementById('card-type-detector');
  const cardForm = document.getElementById('card-form');

  if (!numInput) return;

  // Auto spaces card number format
  numInput.oninput = (e) => {
    let val = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    let matches = val.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || "";
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      e.target.value = parts.join(" ");
    } else {
      e.target.value = val;
    }

    // Network Identification logic
    const firstChar = val.charAt(0);
    if (firstChar === '4') {
      detectorText.textContent = "Visa Detected";
      detectorText.style.color = "var(--color-primary-blue)";
    } else if (firstChar === '5') {
      detectorText.textContent = "Mastercard Detected";
      detectorText.style.color = "var(--color-success-green)";
    } else if (firstChar === '3') {
      detectorText.textContent = "Amex Detected";
      detectorText.style.color = "var(--color-warning-orange)";
    } else {
      detectorText.textContent = "Detecting card network...";
      detectorText.style.color = "var(--text-muted)";
    }
  };

  // Expiry date format (MM/YY) auto slash
  expiryInput.oninput = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length >= 2) {
      e.target.value = val.substring(0, 2) + "/" + val.substring(2, 4);
    } else {
      e.target.value = val;
    }
  };

  // Clean form submits with Luhn algorithms check
  cardForm.onsubmit = (e) => {
    e.preventDefault();
    const num = numInput.value;
    const holder = holderInput.value;
    const expiry = expiryInput.value;
    const cvv = cvvInput.value;
    
    // Check validation logic
    if (!validateLuhn(num)) {
      numInput.classList.add('error');
      detectorText.textContent = "Luhn check failed: Invalid card number config.";
      detectorText.style.color = "var(--color-danger-red)";
      showToast("Card Invalid", "Please check your card details and try again.", "error");
      return;
    }

    // Expiry check simple
    const expParts = expiry.split("/");
    if (expParts.length !== 2 || parseInt(expParts[0]) > 12) {
      expiryInput.classList.add('error');
      showToast("Expiry Date Invalid", "Please enter a valid expiry date.", "error");
      return;
    }

    let network = "Visa";
    if (num.charAt(0) === '5') network = "Mastercard";
    if (num.charAt(0) === '3') network = "Amex";

    addCard(num, holder, expiry, cvv, network);
    hideModal('card-modal');
    showToast("Card Added", "Credit card saved securely.", "success");
    renderWalletView();
  };
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderWalletView = renderWalletView;
export default renderWalletView;
