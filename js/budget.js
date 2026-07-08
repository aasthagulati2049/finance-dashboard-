/*
  FinTrack - Budget View Controller
  Renders monthly summaries, category allocations, limit sliders, and alert toggles.
*/

import { getAppState, saveAppState, updateBudgetLimit, addCategoryBudget, deleteCategoryBudget, toggleBudgetAlerts, updateBudgetThreshold } from './data.js';
import { formatCurrency } from './dashboard.js';
import { showToast, showModal, hideModal } from './app.js';

const renderBudgetView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  // Math summary values
  let totalLimit = 0;
  let totalSpent = 0;
  Object.values(state.budgets).forEach(b => {
    totalLimit += b.limit;
    totalSpent += b.spent;
  });
  const totalRemaining = Math.max(0, totalLimit - totalSpent);
  const totalPct = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
        <div>
          <h1 class="text-h1">Budget Planner</h1>
          <p class="text-secondary-color" style="margin-top: 4px;">Set thresholds and monitor monthly spending caps</p>
        </div>
        <button id="budget-create-btn" class="btn btn-primary">
          <i data-lucide="plus"></i>
          <span>Create Budget</span>
        </button>
      </div>

      <!-- OVERVIEW GRID -->
      <section class="grid-cols-2-1">
        
        <!-- Total Budget Summary Card -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md); justify-content: center;">
          <h3 class="text-h3">Monthly Overview</h3>
          
          <div class="grid-3" style="gap: var(--spacing-md); text-align: center; margin-top: var(--spacing-xs);">
            <div>
              <p class="text-caption text-label text-muted-color">Total Budget</p>
              <p class="text-h2" style="font-weight: 700; margin-top: 4px;">${formatCurrency(totalLimit, currency)}</p>
            </div>
            <div>
              <p class="text-caption text-label text-muted-color">Total Spent</p>
              <p class="text-h2 text-danger" style="font-weight: 700; margin-top: 4px;">${formatCurrency(totalSpent, currency)}</p>
            </div>
            <div>
              <p class="text-caption text-label text-muted-color">Remaining</p>
              <p class="text-h2 text-success" style="font-weight: 700; margin-top: 4px;">${formatCurrency(totalRemaining, currency)}</p>
            </div>
          </div>
          
          <div class="progress-container" style="margin-top: var(--spacing-sm);">
            <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; margin-bottom: 4px;">
              <span class="text-secondary-color">Total usage progress</span>
              <span class="font-mono text-secondary-color">${totalPct.toFixed(1)}% Used</span>
            </div>
            <div class="progress-track" style="height: 12px;">
              <div id="overall-budget-progress-bar" class="progress-fill" style="width: 0%;"></div>
            </div>
          </div>
        </div>

        <!-- Alert Threshold Panel -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Threshold & Alerts</h3>
          
          <!-- Alerts toggling -->
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border); padding-bottom: var(--spacing-sm);">
            <div>
              <p style="font-weight: 600; color: var(--text-headings);">Trigger Notifications</p>
              <p class="text-sm text-secondary-color">Receive warning badges on card limits</p>
            </div>
            <label class="checkbox-group" style="padding: 8px 0;">
              <input type="checkbox" id="budget-alerts-toggle" ${state.budgetAlertsEnabled ? 'checked' : ''} style="width: 20px; height: 20px;">
            </label>
          </div>
          
          <!-- Slider input threshold -->
          <div style="display: flex; flex-direction: column; gap: var(--spacing-xs); margin-top: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 500;">
              <span class="text-secondary-color">Alert Threshold Limit</span>
              <span class="text-primary-color" id="budget-threshold-display">${state.budgetAlertThreshold}% Spent</span>
            </div>
            <input type="range" id="budget-threshold-slider" min="50" max="95" step="5" value="${state.budgetAlertThreshold}" style="width: 100%; height: 6px; cursor: pointer; accent-color: var(--color-primary-blue);" ${!state.budgetAlertsEnabled ? 'disabled' : ''}>
          </div>
        </div>

      </section>

      <!-- CATEGORY BUDGETS LIST -->
      <section style="display: flex; flex-direction: column; gap: var(--spacing-md);">
        <h3 class="text-h3">Allocations by Category</h3>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: var(--spacing-lg);" id="budget-categories-list">
          <!-- Rendered dynamically -->
        </div>
      </section>

    </div>

    <!-- Create/Edit Category Budget Modal (Self-contained overlay snippet) -->
    <div id="add-budget-modal" class="modal-overlay">
      <div class="modal-panel">
        <div class="modal-header">
          <h3 id="add-budget-title" class="text-h3">Create Category Budget</h3>
          <button class="icon-btn modal-close-btn"><i data-lucide="x"></i></button>
        </div>
        <form id="add-budget-form" class="modal-body">
          <input type="hidden" id="budget-edit-mode" value="false">
          
          <div class="form-group" id="budget-cat-name-field">
            <label class="form-label" for="budget-cat-input">Category Name</label>
            <input type="text" id="budget-cat-input" class="form-control" placeholder="e.g. Health, Shopping" required>
          </div>
          
          <div class="form-group">
            <label class="form-label" for="budget-limit-input">Budget Limit (₹)</label>
            <input type="number" id="budget-limit-input" class="form-control" placeholder="0.00" required>
          </div>
        </form>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary modal-close-btn">Cancel</button>
          <button type="submit" form="add-budget-form" class="btn btn-primary">Save Budget</button>
        </div>
      </div>
    </div>
  `;

  // --- Overall budget animation fill ---
  setTimeout(() => {
    const overallBar = document.getElementById('overall-budget-progress-bar');
    if (overallBar) {
      overallBar.style.width = `${Math.min(totalPct, 100)}%`;
      overallBar.className = 'progress-fill';
      if (totalPct < 70) overallBar.classList.add('safe');
      else if (totalPct <= 90) overallBar.classList.add('warning');
      else overallBar.classList.add('danger');
    }
  }, 100);

  // --- Render Categories Grid ---
  const renderCategories = () => {
    const container = document.getElementById('budget-categories-list');
    if (!container) return;

    const budgets = state.budgets;
    const entries = Object.entries(budgets);

    if (entries.length === 0) {
      container.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
          No budgets configured yet. Click "Create Budget" to map limits.
        </div>
      `;
      return;
    }

    container.innerHTML = entries.map(([name, b]) => {
      const pct = b.limit > 0 ? (b.spent / b.limit) * 100 : 0;
      const remaining = Math.max(0, b.limit - b.spent);
      const progressBarClass = pct < 70 ? 'safe' : pct <= 90 ? 'warning' : 'danger';
      const progressColor = pct > 90 ? 'var(--color-danger-red)' : pct > 70 ? 'var(--color-warning-orange)' : 'var(--color-success-green)';

      let icon = "grid";
      if (name === 'Housing') icon = "home";
      else if (name === 'Travelling') icon = "car";
      else if (name === 'Food & Grocery') icon = "shopping-bag";
      else if (name === 'Entertainment') icon = "film";
      else if (name === 'Healthcare') icon = "activity";

      return `
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <!-- Top Row Header -->
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
              <div class="icon-btn" style="background-color: ${b.color}15; color: ${b.color}; cursor: default; border-radius: var(--radius-md);">
                <i data-lucide="${icon}" style="width: 18px; height: 18px;"></i>
              </div>
              <div>
                <h4 class="text-h4">${name}</h4>
                <span class="text-sm text-secondary-color">${formatCurrency(b.spent, currency)} spent of ${formatCurrency(b.limit, currency)}</span>
              </div>
            </div>
            
            <!-- Actions -->
            <div style="display: flex; gap: 4px;">
              <button class="icon-btn budget-edit-btn" data-category="${name}" data-limit="${b.limit}" style="width: 28px; height: 28px;" title="Edit Limit">
                <i data-lucide="pencil" style="width: 12px; height: 12px;"></i>
              </button>
              <button class="icon-btn budget-delete-btn text-danger" data-category="${name}" style="width: 28px; height: 28px;" title="Delete Budget">
                <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i>
              </button>
            </div>
          </div>
          
          <!-- Mid Progress row -->
          <div class="progress-container">
            <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 2px;">
              <span class="text-secondary-color">${formatCurrency(remaining, currency)} remaining</span>
              <span class="font-mono" style="font-weight: 600; color: ${progressColor}">${pct.toFixed(0)}% Used</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${progressBarClass}" style="width: ${Math.min(pct, 100)}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind Edit clicks
    document.querySelectorAll('.budget-edit-btn').forEach(btn => {
      btn.onclick = () => {
        const cat = btn.getAttribute('data-category');
        const lim = btn.getAttribute('data-limit');
        openEditBudgetModal(cat, lim);
      };
    });

    // Bind Delete clicks
    document.querySelectorAll('.budget-delete-btn').forEach(btn => {
      btn.onclick = () => {
        const cat = btn.getAttribute('data-category');
        const confirmMsg = document.getElementById('confirm-message');
        confirmMsg.textContent = `Are you sure you want to delete budget limits for category '${cat}'?`;
        
        showModal('confirm-modal', () => {
          deleteCategoryBudget(cat);
          showToast("Budget Deleted", `Cap for category '${cat}' removed.`, "success");
          renderBudgetView();
        });
      };
    });
  };

  renderCategories();

  // --- Bind Alerts triggers ---
  const toggleCheckbox = document.getElementById('budget-alerts-toggle');
  const sliderInput = document.getElementById('budget-threshold-slider');
  const thresholdDisplay = document.getElementById('budget-threshold-display');

  toggleCheckbox.onchange = (e) => {
    const isChecked = e.target.checked;
    toggleBudgetAlerts(isChecked);
    sliderInput.disabled = !isChecked;
    showToast("Alert Preferences Updated", `Budget thresholds warnings ${isChecked ? 'enabled' : 'disabled'}.`, "success");
  };

  sliderInput.oninput = (e) => {
    const val = e.target.value;
    thresholdDisplay.textContent = `${val}% Spent`;
  };

  sliderInput.onchange = (e) => {
    const val = e.target.value;
    updateBudgetThreshold(val);
    showToast("Threshold Updated", `Notifications triggers now set at ${val}%.`, "success");
    renderBudgetView();
  };

  // Create budget click
  document.getElementById('budget-create-btn').onclick = () => {
    openAddBudgetModal();
  };
};

// --- Add/Edit modal controllers ---
const openAddBudgetModal = () => {
  const form = document.getElementById('add-budget-form');
  const title = document.getElementById('add-budget-title');
  const editField = document.getElementById('budget-edit-mode');
  const nameField = document.getElementById('budget-cat-name-field');
  
  form.reset();
  editField.value = "false";
  nameField.style.display = 'flex';
  title.textContent = "Create Category Budget";

  showModal('add-budget-modal');

  form.onsubmit = (e) => {
    e.preventDefault();
    const cat = document.getElementById('budget-cat-input').value.trim();
    const limit = document.getElementById('budget-limit-input').value;

    addCategoryBudget(cat, limit);
    hideModal('add-budget-modal');
    showToast("Budget Configured", `Limit set for category '${cat}'.`, "success");
    renderBudgetView();
  };
};

const openEditBudgetModal = (category, limit) => {
  const form = document.getElementById('add-budget-form');
  const title = document.getElementById('add-budget-title');
  const editField = document.getElementById('budget-edit-mode');
  const nameField = document.getElementById('budget-cat-name-field');
  const limitInput = document.getElementById('budget-limit-input');

  editField.value = "true";
  nameField.style.display = 'none'; // Lock category edit
  title.textContent = `Edit Budget Limit - ${category}`;
  limitInput.value = limit;

  showModal('add-budget-modal');

  form.onsubmit = (e) => {
    e.preventDefault();
    const newLimit = limitInput.value;

    updateBudgetLimit(category, newLimit);
    hideModal('add-budget-modal');
    showToast("Limit Updated", `Updated ${category} budget ceiling.`, "success");
    renderBudgetView();
  };
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderBudgetView = renderBudgetView;
export default renderBudgetView;
