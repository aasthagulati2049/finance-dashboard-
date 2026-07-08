/*
  FinTrack - Transactions Logs Controller
  Renders full transaction tables, search, filters, pagination, and edit/delete forms.
*/

import { getAppState, saveAppState, addTransaction, updateTransaction, deleteTransaction, searchAndFilterTransactions } from './data.js';
import { formatCurrency } from './dashboard.js';
import { showToast, showModal, hideModal } from './app.js';

// Page state variables
let searchQuery = "";
let activeFilters = {
  type: "all",
  category: "all",
  status: "all",
  startDate: "",
  endDate: "",
  sortBy: "date-desc"
};
let currentPage = 1;
const itemsPerPage = 8;

const renderTransactionsView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  // Gather categories list for filters dropdown
  const budgetCategories = Object.keys(state.budgets);
  const categoriesList = ["Fixed income", "Variable income", ...budgetCategories];

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
        <div>
          <h1 class="text-h1">Transaction History</h1>
          <p class="text-secondary-color" style="margin-top: 4px;">Search and manage your financial records</p>
        </div>
        <button id="txn-add-new-btn" class="btn btn-primary">
          <i data-lucide="plus"></i>
          <span>Add Transaction</span>
        </button>
      </div>

      <!-- FILTER CONTROLS BAR -->
      <div class="card" style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: var(--spacing-md);">
        
        <!-- Search bar -->
        <div style="position: relative; width: 100%;">
          <i data-lucide="search" style="position: absolute; left: 12px; top: 10px; color: var(--text-muted); width: 18px; height: 18px;"></i>
          <input type="text" id="txn-search-input" class="form-control" placeholder="Search by description, transaction ID or transaction notes..." style="padding-left: var(--spacing-2xl);" value="${searchQuery}">
        </div>
        
        <!-- Filter dropdown grids -->
        <div class="grid-4" style="gap: var(--spacing-md);">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="filter-type">Type</label>
            <select id="filter-type" class="form-control">
              <option value="all" ${activeFilters.type === 'all' ? 'selected' : ''}>All Types</option>
              <option value="income" ${activeFilters.type === 'income' ? 'selected' : ''}>Income</option>
              <option value="expense" ${activeFilters.type === 'expense' ? 'selected' : ''}>Expense</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="filter-category">Category</label>
            <select id="filter-category" class="form-control">
              <option value="all">All Categories</option>
              ${categoriesList.map(c => `<option value="${c}" ${activeFilters.category === c ? 'selected' : ''}>${c}</option>`).join("")}
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="filter-status">Status</label>
            <select id="filter-status" class="form-control">
              <option value="all" ${activeFilters.status === 'all' ? 'selected' : ''}>All Statuses</option>
              <option value="Completed" ${activeFilters.status === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="Pending" ${activeFilters.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Failed" ${activeFilters.status === 'Failed' ? 'selected' : ''}>Failed</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="filter-sort">Sort By</label>
            <select id="filter-sort" class="form-control">
              <option value="date-desc" ${activeFilters.sortBy === 'date-desc' ? 'selected' : ''}>Date (Newest)</option>
              <option value="date-asc" ${activeFilters.sortBy === 'date-asc' ? 'selected' : ''}>Date (Oldest)</option>
              <option value="amount-desc" ${activeFilters.sortBy === 'amount-desc' ? 'selected' : ''}>Amount (High to Low)</option>
              <option value="amount-asc" ${activeFilters.sortBy === 'amount-asc' ? 'selected' : ''}>Amount (Low to High)</option>
              <option value="name-asc" ${activeFilters.sortBy === 'name-asc' ? 'selected' : ''}>Name (A to Z)</option>
            </select>
          </div>
        </div>
        
        <!-- Custom Datepicker range picker toggle -->
        <div style="display: flex; gap: var(--spacing-md); align-items: center; flex-wrap: wrap;">
          <span class="text-sm text-secondary-color" style="font-weight: 500;">Custom Date Range:</span>
          <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
            <input type="date" id="filter-start-date" class="form-control" style="width: 140px; height: 32px; padding: 0 8px;" value="${activeFilters.startDate}">
            <span class="text-muted-color">to</span>
            <input type="date" id="filter-end-date" class="form-control" style="width: 140px; height: 32px; padding: 0 8px;" value="${activeFilters.endDate}">
          </div>
          <button id="filter-reset-btn" class="btn btn-ghost" style="padding: 2px 8px; font-size: 12px; height: 30px;">Reset Filters</button>
        </div>
        
      </div>

      <!-- MAIN TABLE CARD -->
      <div class="card" style="padding: 0; overflow: hidden;">
        <div class="table-container">
          <table class="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>ID</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date & Time</th>
                <th style="text-align: right;">Amount</th>
                <th style="text-align: center; width: 100px;">Actions</th>
              </tr>
            </thead>
            <tbody id="txn-tbody-rows">
              <!-- Loaded dynamically -->
            </tbody>
          </table>
        </div>
        
        <!-- PAGINATION CONTROLS -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-lg); border-top: 1px solid var(--color-border); background-color: var(--bg-page);">
          <span class="text-sm text-secondary-color" id="txn-pagination-info">Showing 0-0 of 0 entries</span>
          <div style="display: flex; gap: var(--spacing-xs);">
            <button id="btn-page-prev" class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px;">Previous</button>
            <button id="btn-page-next" class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px;">Next</button>
          </div>
        </div>
      </div>

    </div>
  `;

  // --- Render Row Items ---
  const renderRows = () => {
    const tbody = document.getElementById('txn-tbody-rows');
    const paginationInfo = document.getElementById('txn-pagination-info');
    const btnPrev = document.getElementById('btn-page-prev');
    const btnNext = document.getElementById('btn-page-next');
    
    if (!tbody) return;

    // Filter and Sort data
    const filteredTxns = searchAndFilterTransactions(searchQuery, activeFilters);
    const totalItems = filteredTxns.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    // Bounds check
    if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIdx = (currentPage - 1) * itemsPerPage;
    const endIdx = Math.min(startIdx + itemsPerPage, totalItems);

    const pageItems = filteredTxns.slice(startIdx, endIdx);

    // Update Pagination indicators
    paginationInfo.textContent = totalItems > 0 
      ? `Showing ${startIdx + 1}-${endIdx} of ${totalItems} transactions`
      : "Showing 0-0 of 0 transactions";
      
    btnPrev.disabled = currentPage === 1 || totalItems === 0;
    btnNext.disabled = currentPage === totalPages || totalItems === 0;

    if (totalItems === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 48px; color: var(--text-secondary);">
            <div style="display: flex; flex-direction: column; gap: var(--spacing-sm); align-items: center;">
              <i data-lucide="info" style="width: 32px; height: 32px; color: var(--text-muted);"></i>
              <span style="font-weight: 600;">No transactions found.</span>
              <p class="text-sm text-muted-color">Add a transaction or clear your filters to display details.</p>
            </div>
          </td>
        </tr>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    tbody.innerHTML = pageItems.map(t => {
      const d = new Date(t.date);
      const formattedDate = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) + 
        ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
      
      const badgeClass = t.status === 'Completed' ? 'badge-completed' : t.status === 'Pending' ? 'badge-pending' : 'badge-failed';
      const amountPrefix = t.type === 'income' ? '+' : '-';
      const amountClass = t.type === 'income' ? 'text-success' : 'text-primary';
      const initials = t.name.split(" ").map(w => w[0]).join("").slice(0, 2);

      return `
        <tr>
          <td>
            <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
              <div class="avatar-circle font-mono" style="width: 32px; height: 32px; font-size: 11px; background-color: var(--color-primary-blue); font-weight: 600;">${initials}</div>
              <div>
                <p style="font-weight: 600; color: var(--text-headings);">${t.name}</p>
                ${t.notes ? `<p class="text-caption text-muted-color" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${t.notes}</p>` : ''}
              </div>
            </div>
          </td>
          <td class="font-mono text-muted-color" style="font-size: 11px;">${t.id}</td>
          <td><span style="background-color: var(--bg-surface-hover); color: var(--text-secondary); padding: 2px 8px; border-radius: var(--radius-sm); font-size: 11px; font-weight: 500;">${t.category}</span></td>
          <td><span class="badge ${badgeClass}">${t.status}</span></td>
          <td class="text-sm text-secondary-color">${formattedDate}</td>
          <td class="font-mono ${amountClass}" style="text-align: right; font-weight: 600;">
            ${amountPrefix}${formatCurrency(t.amount, currency)}
          </td>
          <td style="text-align: center;">
            <div style="display: flex; gap: 4px; justify-content: center;">
              <button class="icon-btn txn-edit-row-btn" data-id="${t.id}" style="width: 28px; height: 28px;" title="Edit Transaction">
                <i data-lucide="pencil" style="width: 14px; height: 14px;"></i>
              </button>
              <button class="icon-btn txn-delete-row-btn text-danger" data-id="${t.id}" style="width: 28px; height: 28px;" title="Delete Transaction">
                <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind edit/delete click actions
    document.querySelectorAll('.txn-edit-row-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        openEditTxnModal(id);
      };
    });

    document.querySelectorAll('.txn-delete-row-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const confirmMsg = document.getElementById('confirm-message');
        confirmMsg.textContent = `Are you sure you want to permanently delete transaction ${id}?`;
        showModal('confirm-modal', () => {
          deleteTransaction(id);
          showToast("Transaction Deleted", `Record ${id} removed successfully.`, "success");
          renderTransactionsView();
        });
      };
    });
  };

  renderRows();

  // --- Bind Filters Controls ---
  const searchInput = document.getElementById('txn-search-input');
  const typeFilter = document.getElementById('filter-type');
  const catFilter = document.getElementById('filter-category');
  const statusFilter = document.getElementById('filter-status');
  const sortFilter = document.getElementById('filter-sort');
  const startPicker = document.getElementById('filter-start-date');
  const endPicker = document.getElementById('filter-end-date');
  const resetBtn = document.getElementById('filter-reset-btn');

  const onFilterChange = () => {
    searchQuery = searchInput.value;
    activeFilters.type = typeFilter.value;
    activeFilters.category = catFilter.value;
    activeFilters.status = statusFilter.value;
    activeFilters.sortBy = sortFilter.value;
    activeFilters.startDate = startPicker.value;
    activeFilters.endDate = endPicker.value;
    currentPage = 1; // Reset to page 1
    renderRows();
  };

  searchInput.addEventListener('input', onFilterChange);
  typeFilter.addEventListener('change', () => {
    // Dynamically limit category list filters if needed
    onFilterChange();
  });
  catFilter.addEventListener('change', onFilterChange);
  statusFilter.addEventListener('change', onFilterChange);
  sortFilter.addEventListener('change', onFilterChange);
  startPicker.addEventListener('change', onFilterChange);
  endPicker.addEventListener('change', onFilterChange);

  resetBtn.addEventListener('click', () => {
    searchInput.value = "";
    searchQuery = "";
    activeFilters = {
      type: "all",
      category: "all",
      status: "all",
      startDate: "",
      endDate: "",
      sortBy: "date-desc"
    };
    typeFilter.value = "all";
    catFilter.value = "all";
    statusFilter.value = "all";
    sortFilter.value = "date-desc";
    startPicker.value = "";
    endPicker.value = "";
    currentPage = 1;
    renderRows();
    showToast("Filters Cleared", "Search parameters reset.", "info");
  });

  // --- Pagination clicks ---
  document.getElementById('btn-page-prev').onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderRows();
    }
  };
  document.getElementById('btn-page-next').onclick = () => {
    const filteredTxns = searchAndFilterTransactions(searchQuery, activeFilters);
    const totalPages = Math.ceil(filteredTxns.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderRows();
    }
  };

  // --- Add Transaction Trigger ---
  document.getElementById('txn-add-new-btn').onclick = () => {
    openAddTxnModal();
  };
};

// --- Modals Controller Helpers ---
const openAddTxnModal = () => {
  const form = document.getElementById('transaction-form');
  const title = document.getElementById('transaction-modal-title');
  const submitBtn = document.getElementById('txn-submit-btn');
  const editIdField = document.getElementById('txn-edit-id');
  const amountField = document.getElementById('txn-amount');
  const nameField = document.getElementById('txn-name');
  const dateField = document.getElementById('txn-date');
  const notesField = document.getElementById('txn-notes');
  const catSelect = document.getElementById('txn-category');

  form.reset();
  editIdField.value = "";
  title.textContent = "Add New Transaction";
  submitBtn.textContent = "Save Transaction";
  
  // Set date to today default
  const todayStr = new Date().toISOString().split('T')[0];
  dateField.value = todayStr;

  const categories = {
    income: ["Fixed income", "Variable income"],
    expense: ["Housing", "Travelling", "Food & Grocery", "Entertainment", "Healthcare", "Others"]
  };

  const populateCategories = (type) => {
    catSelect.innerHTML = categories[type].map(c => `<option value="${c}">${c}</option>`).join("");
  };

  populateCategories('income'); // default check

  // Toggle dynamic categories selection on radio switch
  form.elements['txn-type'].forEach(radio => {
    radio.onclick = (e) => {
      populateCategories(e.target.value);
    };
  });

  showModal('transaction-modal');

  form.onsubmit = (e) => {
    e.preventDefault();
    const type = form.querySelector('input[name="txn-type"]:checked').value;
    const amount = amountField.value;
    const name = nameField.value.trim();
    const category = catSelect.value;
    const dateVal = dateField.value;
    const notes = notesField.value.trim();

    addTransaction(type, amount, name, category, dateVal, notes);
    hideModal('transaction-modal');
    showToast("Transaction Logged", `${name} logged successfully.`, "success");
    renderTransactionsView();
  };
};

const openEditTxnModal = (id) => {
  const state = getAppState();
  const txn = state.transactions.find(t => t.id === id);
  if (!txn) return;

  const form = document.getElementById('transaction-form');
  const title = document.getElementById('transaction-modal-title');
  const submitBtn = document.getElementById('txn-submit-btn');
  const editIdField = document.getElementById('txn-edit-id');
  const amountField = document.getElementById('txn-amount');
  const nameField = document.getElementById('txn-name');
  const dateField = document.getElementById('txn-date');
  const notesField = document.getElementById('txn-notes');
  const catSelect = document.getElementById('txn-category');

  title.textContent = `Edit Transaction ${id}`;
  submitBtn.textContent = "Update Transaction";
  editIdField.value = id;
  
  // Prefill details
  amountField.value = txn.amount;
  nameField.value = txn.name;
  dateField.value = new Date(txn.date).toISOString().split('T')[0];
  notesField.value = txn.notes || "";

  // Set radio trigger check
  form.elements['txn-type'].forEach(radio => {
    if (radio.value === txn.type) {
      radio.checked = true;
    }
  });

  const categories = {
    income: ["Fixed income", "Variable income"],
    expense: ["Housing", "Travelling", "Food & Grocery", "Entertainment", "Healthcare", "Others"]
  };

  const populateCategories = (type) => {
    catSelect.innerHTML = categories[type].map(c => `<option value="${c}" ${c === txn.category ? 'selected' : ''}>${c}</option>`).join("");
  };

  populateCategories(txn.type);

  // Toggle dynamic categories selection on radio switch
  form.elements['txn-type'].forEach(radio => {
    radio.onclick = (e) => {
      populateCategories(e.target.value);
    };
  });

  showModal('transaction-modal');

  form.onsubmit = (e) => {
    e.preventDefault();
    const type = form.querySelector('input[name="txn-type"]:checked').value;
    const amount = amountField.value;
    const name = nameField.value.trim();
    const category = catSelect.value;
    const dateVal = dateField.value;
    const notes = notesField.value.trim();

    updateTransaction(id, {
      type,
      amount,
      name,
      category,
      date: new Date(dateVal).toISOString(),
      notes
    });
    hideModal('transaction-modal');
    showToast("Transaction Updated", `Changes to ${id} saved successfully.`, "success");
    renderTransactionsView();
  };
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderTransactionsView = renderTransactionsView;
export default renderTransactionsView;
