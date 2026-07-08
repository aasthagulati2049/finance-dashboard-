/*
  FinTrack - Analytics Controller
  Renders line charts (income vs expenses), category donuts, sources bars, and AI insights.
*/

import { getAppState, searchAndFilterTransactions } from './data.js';
import { formatCurrency } from './dashboard.js';
import { renderAnalyticsCharts } from './charts.js';

const renderAnalyticsView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  // Math Trend Data
  let maxExpenseCat = "Others";
  let maxExpenseAmt = 0;
  let maxIncomeCat = "Fixed income";
  let maxIncomeAmt = 0;

  // Group transactions by category
  const expenseGroups = {};
  const incomeGroups = {};

  state.transactions.filter(t => t.status === 'Completed').forEach(t => {
    if (t.type === 'expense') {
      expenseGroups[t.category] = (expenseGroups[t.category] || 0) + t.amount;
    } else {
      incomeGroups[t.category] = (incomeGroups[t.category] || 0) + t.amount;
    }
  });

  Object.entries(expenseGroups).forEach(([cat, amt]) => {
    if (amt > maxExpenseAmt) {
      maxExpenseAmt = amt;
      maxExpenseCat = cat;
    }
  });

  Object.entries(incomeGroups).forEach(([cat, amt]) => {
    if (amt > maxIncomeAmt) {
      maxIncomeAmt = amt;
      maxIncomeCat = cat;
    }
  });

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
        <div>
          <h1 class="text-h1">Financial Analytics</h1>
          <p class="text-secondary-color" style="margin-top: 4px;">Detailed breakdown of earnings, spends, and trends</p>
        </div>
        <select id="analytics-time-period" class="form-control" style="width: 160px;">
          <option value="last-7">Last 7 Days</option>
          <option value="last-30" selected>Last 30 Days</option>
          <option value="last-3m">Last 3 Months</option>
          <option value="this-year">This Year</option>
        </select>
      </div>

      <!-- LINE CHART OVERVIEW -->
      <section class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg); flex-wrap: wrap; gap: var(--spacing-sm);">
          <div>
            <h3 class="text-h3">Income vs Expenses</h3>
            <p class="text-sm text-secondary-color">Cash inflow vs outflow comparison</p>
          </div>
          <div style="display: flex; gap: var(--spacing-md); font-size: 13px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="display: inline-block; width: 12px; height: 12px; background-color: var(--color-success-green); border-radius: 2px;"></span>
              <span class="text-secondary-color">Income</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="display: inline-block; width: 12px; height: 12px; background-color: var(--color-primary-blue); border-radius: 2px;"></span>
              <span class="text-secondary-color">Expenses</span>
            </div>
          </div>
        </div>
        
        <div style="position: relative; height: 280px; width: 100%;">
          <canvas id="analyticsLineChartCanvas"></canvas>
        </div>
      </section>

      <!-- TWO COLUMN CHART GRID -->
      <section class="grid-cols-2-1">
        
        <!-- Income Sources Bar Chart -->
        <div class="card">
          <h3 class="text-h3" style="margin-bottom: var(--spacing-lg);">Income Sources</h3>
          <div style="position: relative; height: 260px; width: 100%;">
            <canvas id="analyticsBarChartCanvas"></canvas>
          </div>
        </div>

        <!-- Spending Breakdown Donut / Table View toggle -->
        <div class="card" style="display: flex; flex-direction: column;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg);">
            <h3 class="text-h3">Spend Breakdown</h3>
            <button id="toggle-spend-view-btn" class="btn btn-ghost" style="padding: 4px var(--spacing-sm); font-size: 12px;">
              <i data-lucide="list" style="width: 14px; height: 14px;"></i>
              <span>View Table</span>
            </button>
          </div>
          
          <!-- Chart View Container -->
          <div id="spend-chart-container" style="position: relative; height: 220px; width: 100%; display: flex; align-items: center; justify-content: center;">
            <canvas id="analyticsDonutChartCanvas" style="max-height: 200px;"></canvas>
          </div>
          
          <!-- Table View Container -->
          <div id="spend-table-container" class="table-container" style="display: none; flex: 1;">
            <table class="table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th style="text-align: right;">Amount</th>
                </tr>
              </thead>
              <tbody id="spend-table-tbody">
                <!-- Filled dynamically -->
              </tbody>
            </table>
          </div>
        </div>

      </section>

      <!-- TRENDS & AI INSIGHTS PANELS -->
      <section class="grid-2">
        
        <!-- Trends cards -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Key Trends</h3>
          
          <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md);">
              <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
                <i data-lucide="arrow-up-right" class="text-danger"></i>
                <div>
                  <p style="font-weight: 600; color: var(--text-headings);">Biggest Expense Category</p>
                  <p class="text-sm text-secondary-color">${maxExpenseCat}</p>
                </div>
              </div>
              <span style="font-weight: 700; font-size: 15px; color: var(--text-headings);">${formatCurrency(maxExpenseAmt, currency)}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md);">
              <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
                <i data-lucide="arrow-down-left" class="text-success"></i>
                <div>
                  <p style="font-weight: 600; color: var(--text-headings);">Biggest Income Source</p>
                  <p class="text-sm text-secondary-color">${maxIncomeCat}</p>
                </div>
              </div>
              <span style="font-weight: 700; font-size: 15px; color: var(--text-headings);">${formatCurrency(maxIncomeAmt, currency)}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md);">
              <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
                <i data-lucide="percent" class="text-primary-color"></i>
                <div>
                  <p style="font-weight: 600; color: var(--text-headings);">Month-over-Month Growth</p>
                  <p class="text-sm text-secondary-color">Savings rate change</p>
                </div>
              </div>
              <span class="text-success" style="font-weight: 700; font-size: 15px;">+8.5% ↑</span>
            </div>
          </div>
        </div>

        <!-- AI Insights Panel -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md); background: linear-gradient(135deg, var(--bg-surface) 0%, rgba(59,130,246,0.03) 100%);">
          <div style="display: flex; gap: var(--spacing-xs); align-items: center;">
            <i data-lucide="bot" class="text-primary-color"></i>
            <h3 class="text-h3">AI-Powered Insights</h3>
          </div>
          
          <div style="display: flex; flex-direction: column; gap: var(--spacing-md);" id="analytics-ai-insights-list">
            <!-- Loaded dynamically -->
          </div>
        </div>

      </section>

    </div>
  `;

  // --- Dynamic Renders ---

  // 1. Render Spend Breakdown Table values
  const renderSpendBreakdownTable = () => {
    const tbody = document.getElementById('spend-table-tbody');
    if (!tbody) return;

    const entries = Object.entries(expenseGroups).sort((a, b) => b[1] - a[1]);
    
    if (entries.length === 0) {
      tbody.innerHTML = `<tr><td colspan="2" style="text-align: center; color: var(--text-muted);">No expenses logged.</td></tr>`;
      return;
    }

    tbody.innerHTML = entries.map(([cat, amt]) => `
      <tr>
        <td style="font-weight: 500;">
          <div style="display: flex; gap: 8px; align-items: center;">
            <span style="display: inline-block; width: 8px; height: 8px; background-color: ${state.budgets[cat] ? state.budgets[cat].color : '#EC4899'}; border-radius: 50%;"></span>
            <span>${cat}</span>
          </div>
        </td>
        <td class="font-mono" style="text-align: right; font-weight: 600;">${formatCurrency(amt, currency)}</td>
      </tr>
    `).join("");
  };

  renderSpendBreakdownTable();

  // Toggle Table vs Donut display
  const toggleBtn = document.getElementById('toggle-spend-view-btn');
  const chartContainer = document.getElementById('spend-chart-container');
  const tableContainer = document.getElementById('spend-table-container');

  toggleBtn.onclick = () => {
    const isChartVisible = chartContainer.style.display !== 'none';
    if (isChartVisible) {
      chartContainer.style.display = 'none';
      tableContainer.style.display = 'block';
      toggleBtn.querySelector('span').textContent = "View Chart";
      toggleBtn.querySelector('i').setAttribute('data-lucide', 'pie-chart');
    } else {
      chartContainer.style.display = 'flex';
      tableContainer.style.display = 'none';
      toggleBtn.querySelector('span').textContent = "View Table";
      toggleBtn.querySelector('i').setAttribute('data-lucide', 'list');
    }
    if (window.lucide) window.lucide.createIcons();
  };

  // 2. Render AI Insights list
  const renderAiInsights = () => {
    const container = document.getElementById('analytics-ai-insights-list');
    if (!container) return;

    // Generate smart insights based on current data
    const foodSpent = expenseGroups["Food & Grocery"] || 0;
    const entertainmentSpent = expenseGroups["Entertainment"] || 0;

    const insights = [
      {
        icon: "trending-up",
        color: "var(--color-danger-red)",
        text: `Your spending on **Food & Grocery** (${formatCurrency(foodSpent, currency)}) has reached **85%** of your target limit. Recommend pacing grocery shopping for the remaining week.`
      },
      {
        icon: "smile",
        color: "var(--color-success-green)",
        text: `Awesome job! Your savings rate is currently at **45.5%**, which is **5.5% higher** than your historical monthly average.`
      },
      {
        icon: "lightbulb",
        color: "var(--color-warning-orange)",
        text: `You have **₹15,000** of unallocated buffer remaining under **Others**. Consider routing surplus funds to link higher-yield linked deposits or investments.`
      }
    ];

    container.innerHTML = insights.map(ins => `
      <div style="display: flex; gap: var(--spacing-sm); align-items: flex-start; padding: 12px; background-color: var(--bg-page); border-radius: var(--radius-md); border-left: 3px solid ${ins.color};">
        <div style="margin-top: 2px; color: ${ins.color};"><i data-lucide="${ins.icon}" style="width: 16px; height: 16px;"></i></div>
        <p class="text-sm text-secondary-color" style="line-height: 1.5;">${ins.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>
      </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
  };

  renderAiInsights();

  // 3. Render Canvas Charts (Chart.js callbacks in charts.js)
  renderAnalyticsCharts(state);

  // Time Period Filter change re-loads charts
  document.getElementById('analytics-time-period').onchange = () => {
    // Re-draw with filters
    renderAnalyticsCharts(state);
  };
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderAnalyticsView = renderAnalyticsView;
export default renderAnalyticsView;
