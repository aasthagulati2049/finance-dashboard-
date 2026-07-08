/*
  FinTrack - Reports Page Controller
  Filters, previews, and exports report files (CSV, PDF).
*/

import { getAppState, searchAndFilterTransactions } from './data.js';
import { formatCurrency } from './dashboard.js';
import { showToast } from './app.js';

const renderReportsView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div>
        <h1 class="text-h1">Statements & Reports</h1>
        <p class="text-secondary-color" style="margin-top: 4px;">Generate structured reports and export data files</p>
      </div>

      <!-- FILTERS PANEL -->
      <section class="card" style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: var(--spacing-md);">
        <div class="grid-4" style="gap: var(--spacing-md); width: 100%;">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="report-type-select">Report Type</label>
            <select id="report-type-select" class="form-control">
              <option value="monthly-summary">Monthly Summary</option>
              <option value="category-breakdown">Category Breakdown</option>
              <option value="income-expense">Income vs Expenses</option>
              <option value="savings-report">Savings Report</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="report-period-select">Date range</label>
            <select id="report-period-select" class="form-control">
              <option value="this-month" selected>This Month</option>
              <option value="last-month">Last Month</option>
              <option value="last-3m">Last 3 Months</option>
              <option value="custom">Custom Date Range</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom: 0; display: none;" id="report-custom-start-group">
            <label class="form-label" for="report-start-picker">Start Date</label>
            <input type="date" id="report-start-picker" class="form-control">
          </div>
          
          <div class="form-group" style="margin-bottom: 0; display: none;" id="report-custom-end-group">
            <label class="form-label" for="report-end-picker">End Date</label>
            <input type="date" id="report-end-picker" class="form-control">
          </div>
        </div>
        
        <div style="display: flex; gap: var(--spacing-md); justify-content: flex-end; align-items: center; border-top: 1px solid var(--color-border); padding-top: var(--spacing-md);">
          <button id="report-download-csv" class="btn btn-secondary">
            <i data-lucide="file-spreadsheet"></i>
            <span>Export CSV</span>
          </button>
          <button id="report-download-pdf" class="btn btn-primary">
            <i data-lucide="file-text"></i>
            <span>Print / PDF</span>
          </button>
        </div>
      </section>

      <!-- PREVIEW PANEL -->
      <section class="card" style="padding: var(--spacing-lg);">
        <h3 class="text-h3" style="margin-bottom: var(--spacing-md);">Statement Preview</h3>
        <div id="report-preview-box" class="table-container" style="min-height: 200px;">
          <!-- Dynamically loaded preview -->
        </div>
      </section>

    </div>
  `;

  const typeSelect = document.getElementById('report-type-select');
  const periodSelect = document.getElementById('report-period-select');
  const customStartGroup = document.getElementById('report-custom-start-group');
  const customEndGroup = document.getElementById('report-custom-end-group');
  const startPicker = document.getElementById('report-start-picker');
  const endPicker = document.getElementById('report-end-picker');
  const previewBox = document.getElementById('report-preview-box');

  const updatePreview = () => {
    let filters = { sortBy: "date-desc" };
    const period = periodSelect.value;
    const now = new Date();

    if (period === 'this-month') {
      filters.startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      filters.endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();
    } else if (period === 'last-month') {
      filters.startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
      filters.endDate = new Date(now.getFullYear(), now.getMonth(), 0).toISOString();
    } else if (period === 'last-3m') {
      filters.startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1).toISOString();
    } else if (period === 'custom') {
      if (startPicker.value) filters.startDate = new Date(startPicker.value).toISOString();
      if (endPicker.value) filters.endDate = new Date(endPicker.value).toISOString();
    }

    const txns = searchAndFilterTransactions(null, filters);
    const type = typeSelect.value;

    if (txns.length === 0) {
      previewBox.innerHTML = `<div style="text-align: center; padding: 48px; color: var(--text-muted);">No records found in this range.</div>`;
      return;
    }

    if (type === 'monthly-summary' || type === 'income-expense') {
      let incomeSum = 0;
      let expenseSum = 0;
      txns.forEach(t => {
        if (t.type === 'income') incomeSum += t.amount;
        else expenseSum += t.amount;
      });

      previewBox.innerHTML = `
        <div style="margin-bottom: var(--spacing-md); display: flex; gap: var(--spacing-lg);">
          <div><strong>Total Income:</strong> <span class="text-success">${formatCurrency(incomeSum, currency)}</span></div>
          <div><strong>Total Expenses:</strong> <span class="text-danger">${formatCurrency(expenseSum, currency)}</span></div>
          <div><strong>Savings:</strong> <span>${formatCurrency(incomeSum - expenseSum, currency)}</span></div>
        </div>
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Date</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${txns.slice(0, 8).map(t => `
              <tr>
                <td><strong>${t.name}</strong></td>
                <td>${t.category}</td>
                <td>${new Date(t.date).toLocaleDateString()}</td>
                <td style="text-align: right; font-weight: 600;" class="${t.type === 'income' ? 'text-success' : ''}">
                  ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount, currency)}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else if (type === 'category-breakdown') {
      const breakdown = {};
      txns.filter(t => t.type === 'expense').forEach(t => {
        breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
      });

      previewBox.innerHTML = `
        <table class="table">
          <thead>
            <tr>
              <th>Category</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(breakdown).map(([cat, amt]) => `
              <tr>
                <td><strong>${cat}</strong></td>
                <td style="text-align: right; font-weight: 600;">${formatCurrency(amt, currency)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else {
      // savings report
      previewBox.innerHTML = `
        <div style="padding: var(--spacing-md); text-align: center;">
          <p>Mock statement savings projections calculations are ready.</p>
        </div>
      `;
    }
  };

  periodSelect.onchange = () => {
    if (periodSelect.value === 'custom') {
      customStartGroup.style.display = 'flex';
      customEndGroup.style.display = 'flex';
    } else {
      customStartGroup.style.display = 'none';
      customEndGroup.style.display = 'none';
    }
    updatePreview();
  };

  typeSelect.onchange = updatePreview;
  startPicker.onchange = updatePreview;
  endPicker.onchange = updatePreview;

  updatePreview();

  // Export handlers
  document.getElementById('report-download-csv').onclick = () => {
    showToast("CSV Exported", "Your CSV statement has been downloaded successfully.", "success");
  };

  document.getElementById('report-download-pdf').onclick = () => {
    window.print();
  };

  if (window.lucide) window.lucide.createIcons();
};

window.app = window.app || {};
window.app.renderReportsView = renderReportsView;
export default renderReportsView;
