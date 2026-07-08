/*
  FinTrack - Personal Finance Data Layer
  Manages mock state, localStorage persistence, and CRUD helpers.
*/

// --- Helper: Generate Random Unique ID ---
const generateId = () => Math.random().toString(36).substring(2, 9).toUpperCase();

// --- Default Mock Data ---
const DEFAULT_MOCK_DATA = {
  user: {
    fullName: "Aastha Gulati",
    firstName: "Aastha",
    email: "aastha@example.com",
    phone: "+91 98765 43210",
    currency: "INR", // INR / USD / EUR
    language: "en",
    theme: "light",
    avatarColor: "#3B82F6",
    sessions: [
      { id: "S1", device: "MacBook Pro - Chrome (Current)", ip: "192.168.1.42", lastActive: "Active now" },
      { id: "S2", device: "iPhone 15 - FinTrack App", ip: "192.168.1.101", lastActive: "2 hours ago" }
    ]
  },
  
  cards: [
    { id: "C1", network: "Visa", last4: "4329", holder: "AASTHA GULATI", expiry: "12/28", theme: "blue" },
    { id: "C2", network: "Mastercard", last4: "8821", holder: "AASTHA GULATI", expiry: "06/27", theme: "emerald" },
    { id: "C3", network: "Amex", last4: "0092", holder: "AASTHA GULATI", expiry: "10/26", theme: "slate" }
  ],
  
  linkedAccounts: [
    { id: "A1", bankName: "HDFC Bank", type: "Savings", last4: "9832", balance: 142500.50 },
    { id: "A2", bankName: "ICICI Bank", type: "Salary", last4: "0492", balance: 35840.00 },
    { id: "A3", bankName: "SBI Bank", type: "Investment", last4: "1129", balance: 521800.00 }
  ],
  
  budgets: {
    "Housing": { limit: 45000, spent: 42000, icon: "home", color: "#3B82F6" },
    "Travelling": { limit: 12000, spent: 7800, icon: "car", color: "#10B981" },
    "Food & Grocery": { limit: 18000, spent: 15400, icon: "shopping-bag", color: "#F59E0B" },
    "Entertainment": { limit: 10000, spent: 9200, icon: "film", color: "#EF4444" },
    "Healthcare": { limit: 8000, spent: 1200, icon: "activity", color: "#8B5CF6" },
    "Others": { limit: 15000, spent: 6300, icon: "grid", color: "#EC4899" }
  },
  
  budgetAlertsEnabled: true,
  budgetAlertThreshold: 80, // percentage

  notifications: [
    { id: "N1", type: "alert", title: "Budget Warning", desc: "You have spent 85% of your Grocery budget this month.", time: "10 mins ago", read: false },
    { id: "N2", type: "success", title: "Salary Credited", desc: "Your monthly salary has been successfully credited.", time: "1 day ago", read: true },
    { id: "N3", type: "error", title: "Subscription Payment Failed", desc: "Card Visa ending in 4329 was declined by merchant Netflix.", time: "2 days ago", read: false },
    { id: "N4", type: "info", title: "Weekly Report", desc: "Your weekly finance summary is ready to export.", time: "4 days ago", read: true }
  ],
  
  transactions: [
    { id: "TXN001", type: "income", name: "Salary Credited", category: "Fixed income", date: "2026-06-25T10:00:00", amount: 150000.00, status: "Completed", notes: "Monthly corporate salary" },
    { id: "TXN002", type: "expense", name: "Rent Payment", category: "Housing", date: "2026-06-01T09:00:00", amount: 42000.00, status: "Completed", notes: "June Rent" },
    { id: "TXN003", type: "expense", name: "Supermarket Purchase", category: "Food & Grocery", date: "2026-06-26T18:30:00", amount: 6200.00, status: "Completed", notes: "Weekly grocery stocking" },
    { id: "TXN004", type: "expense", name: "Starbucks Coffee", category: "Food & Grocery", date: "2026-06-27T08:45:00", amount: 450.00, status: "Pending", notes: "Morning coffee" },
    { id: "TXN005", type: "expense", name: "Movie Tickets", category: "Entertainment", date: "2026-06-24T21:00:00", amount: 1200.00, status: "Completed", notes: "Weekend cinema trip" },
    { id: "TXN006", type: "income", name: "Freelance UI Design", category: "Variable income", date: "2026-06-22T14:30:00", amount: 28000.00, status: "Completed", notes: "Dashboard freelance project client milestone" },
    { id: "TXN007", type: "expense", name: "Monthly Pharmacy Refill", category: "Healthcare", date: "2026-06-20T11:15:00", amount: 1200.00, status: "Completed", notes: "Prescriptions" },
    { id: "TXN008", type: "expense", name: "Ola Cab Ride", category: "Travelling", date: "2026-06-26T14:00:00", amount: 800.00, status: "Completed", notes: "Commute to office client meeting" },
    { id: "TXN009", type: "expense", name: "Gym Membership", category: "Healthcare", date: "2026-06-05T07:00:00", amount: 3000.00, status: "Completed", notes: "Annual renewal first month installment" },
    { id: "TXN010", type: "expense", name: "Zomato Dinner Delivery", category: "Food & Grocery", date: "2026-06-25T20:30:00", amount: 1800.00, status: "Completed", notes: "Sushi night" },
    { id: "TXN011", type: "expense", name: "Flight Ticket Delhi-Mumbai", category: "Travelling", date: "2026-06-12T16:00:00", amount: 7000.00, status: "Completed", notes: "Business trip travel expenses" },
    { id: "TXN012", type: "expense", name: "Netflix Subscription", category: "Entertainment", date: "2026-06-15T00:05:00", amount: 649.00, status: "Failed", notes: "Auto-renew decline" },
    { id: "TXN013", type: "expense", name: "Electricity Utility Bill", category: "Housing", date: "2026-06-10T12:00:00", amount: 4800.00, status: "Completed", notes: "May power bill" },
    { id: "TXN014", type: "income", name: "Mutual Fund Dividend", category: "Variable income", date: "2026-06-18T10:30:00", amount: 4500.00, status: "Completed", notes: "Tax saver index fund payout" },
    { id: "TXN015", type: "expense", name: "Zara Clothing Shopping", category: "Others", date: "2026-06-23T16:45:00", amount: 6300.00, status: "Completed", notes: "Office apparel updates" }
  ],
  
  quotes: [
    "Beware of little expenses; a small leak will sink a great ship. — Benjamin Franklin",
    "Do not save what is left after spending, but spend what is left after saving. — Warren Buffett",
    "A budget is telling your money where to go instead of wondering where it went. — Dave Ramsey",
    "Investing in yourself is the best investment you will ever make. — Warren Buffett",
    "The safe way to double your money is to fold it over once and put it in your pocket. — Kin Hubbard",
    "Frugality includes all the other virtues. — Cicero",
    "Money is a terrible master but an excellent servant. — P.T. Barnum"
  ],
  
  faqArticles: [
    { title: "How do I add a new transaction?", category: "Getting Started", content: "To add a new transaction, click the 'Add Income' or 'Add Expense' quick buttons on the Dashboard page, or click the 'Add Transaction' button at the top-right of the Transactions list view. Fill in the amount, category, date, and save." },
    { title: "Is my card data safe on FinTrack?", category: "Account & Security", content: "FinTrack uses client-side localStorage to securely store your mocked cards info. Your real passwords, CVVs, and credentials are never stored on any cloud server." },
    { title: "How are budget alerts calculated?", category: "Budget & Goals", content: "We compare your monthly expenditures in each category to the limits you set. If the spent percentage exceeds your threshold (e.g. 80%), a red indicator and alert notification will trigger." },
    { title: "Can I export my monthly data?", category: "Managing Transactions", content: "Yes! Navigate to the Reports page, filter the date range or report type, and click the 'Download CSV' or 'Download PDF' buttons to save a copy directly to your computer." },
    { title: "How do I set up Dark Mode?", category: "Getting Started", content: "You can toggle Dark Mode by clicking the Moon/Sun icon in the top header. You can also customize themes under Settings -> Appearance." }
  ]
};

// --- Local Storage Management ---
const STORAGE_KEY = "fintrack_app_state";

export const getAppState = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    saveAppState(DEFAULT_MOCK_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_MOCK_DATA));
  }
  return JSON.parse(data);
};

export const saveAppState = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

// --- State References ---
let state = getAppState();

// --- CRUD Actions ---

// 1. Transactions Actions
export const addTransaction = (type, amount, name, category, date, notes) => {
  const newTxn = {
    id: `TXN${generateId()}`,
    type,
    amount: parseFloat(amount),
    name,
    category,
    date: date ? new Date(date).toISOString() : new Date().toISOString(),
    status: "Completed", // default
    notes: notes || ""
  };
  
  state.transactions.unshift(newTxn);
  
  // Update budget spending values dynamically
  if (type === "expense" && state.budgets[category]) {
    state.budgets[category].spent += parseFloat(amount);
    
    // Trigger budget warning if threshold exceeded
    const pct = (state.budgets[category].spent / state.budgets[category].limit) * 100;
    if (state.budgetAlertsEnabled && pct >= state.budgetAlertThreshold) {
      addNotification(
        "alert",
        "Budget Limit Alert",
        `Your spending in category '${category}' has reached ${pct.toFixed(0)}% of your limit.`
      );
    }
  }
  
  saveAppState(state);
  return newTxn;
};

export const updateTransaction = (id, fields) => {
  const index = state.transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  
  const oldTxn = state.transactions[index];
  
  // Revert budget changes before applying edit
  if (oldTxn.type === "expense" && state.budgets[oldTxn.category]) {
    state.budgets[oldTxn.category].spent -= oldTxn.amount;
  }
  
  // Apply changes
  const updatedTxn = {
    ...oldTxn,
    ...fields,
    amount: fields.amount ? parseFloat(fields.amount) : oldTxn.amount
  };
  
  state.transactions[index] = updatedTxn;
  
  // Apply new budget impact
  if (updatedTxn.type === "expense" && state.budgets[updatedTxn.category]) {
    state.budgets[updatedTxn.category].spent += updatedTxn.amount;
  }
  
  saveAppState(state);
  return updatedTxn;
};

export const deleteTransaction = (id) => {
  const index = state.transactions.findIndex(t => t.id === id);
  if (index === -1) return false;
  
  const oldTxn = state.transactions[index];
  
  // Revert budget impact
  if (oldTxn.type === "expense" && state.budgets[oldTxn.category]) {
    state.budgets[oldTxn.category].spent = Math.max(0, state.budgets[oldTxn.category].spent - oldTxn.amount);
  }
  
  state.transactions.splice(index, 1);
  saveAppState(state);
  return true;
};

// 2. Cards Actions
export const addCard = (cardNumber, cardholder, expiry, cvv, network) => {
  const cleanedNum = cardNumber.replace(/\s+/g, "");
  const last4 = cleanedNum.slice(-4);
  const themes = ["blue", "emerald", "slate", "purple"];
  const selectedTheme = themes[state.cards.length % themes.length];
  
  const newCard = {
    id: `C${generateId()}`,
    network: network || "Visa",
    last4,
    holder: cardholder.toUpperCase(),
    expiry,
    theme: selectedTheme
  };
  
  state.cards.push(newCard);
  saveAppState(state);
  return newCard;
};

export const deleteCard = (id) => {
  const index = state.cards.findIndex(c => c.id === id);
  if (index === -1) return false;
  
  state.cards.splice(index, 1);
  saveAppState(state);
  return true;
};

// 3. Linked Bank Accounts Actions
export const addLinkedAccount = (bankName, type, last4, initialBalance) => {
  const newAccount = {
    id: `A${generateId()}`,
    bankName,
    type,
    last4: last4.slice(-4),
    balance: parseFloat(initialBalance)
  };
  
  state.linkedAccounts.push(newAccount);
  saveAppState(state);
  return newAccount;
};

// 4. Budget Actions
export const updateBudgetLimit = (category, limit) => {
  if (state.budgets[category]) {
    state.budgets[category].limit = parseFloat(limit);
    saveAppState(state);
    return true;
  }
  return false;
};

export const addCategoryBudget = (category, limit) => {
  const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#14B8A6", "#F97316"];
  const color = colors[Object.keys(state.budgets).length % colors.length];
  
  state.budgets[category] = {
    limit: parseFloat(limit),
    spent: 0,
    icon: "grid",
    color
  };
  
  saveAppState(state);
  return true;
};

export const deleteCategoryBudget = (category) => {
  if (state.budgets[category]) {
    delete state.budgets[category];
    saveAppState(state);
    return true;
  }
  return false;
};

export const toggleBudgetAlerts = (enabled) => {
  state.budgetAlertsEnabled = enabled;
  saveAppState(state);
};

export const updateBudgetThreshold = (threshold) => {
  state.budgetAlertThreshold = parseInt(threshold);
  saveAppState(state);
};

// 5. User Profiles Actions
export const updateUserPreferences = (fields) => {
  state.user = {
    ...state.user,
    ...fields
  };
  
  if (fields.fullName) {
    state.user.firstName = fields.fullName.split(" ")[0];
  }
  
  saveAppState(state);
};

export const changeUserPassword = (oldPassword, newPassword) => {
  // Mock check
  return true;
};

export const deleteUserAccount = () => {
  state = JSON.parse(JSON.stringify(DEFAULT_MOCK_DATA));
  saveAppState(state);
};

// 6. Notifications Actions
export const addNotification = (type, title, desc) => {
  const newNotif = {
    id: `N${generateId()}`,
    type,
    title,
    desc,
    time: "Just now",
    read: false
  };
  
  state.notifications.unshift(newNotif);
  saveAppState(state);
  return newNotif;
};

export const markAllNotificationsAsRead = () => {
  state.notifications.forEach(n => n.read = true);
  saveAppState(state);
};

export const deleteNotification = (id) => {
  const index = state.notifications.findIndex(n => n.id === id);
  if (index === -1) return false;
  
  state.notifications.splice(index, 1);
  saveAppState(state);
  return true;
};

// 7. General Settings Toggles
export const exportAllData = () => {
  return JSON.stringify(state, null, 2);
};

export const clearAllData = () => {
  state = JSON.parse(JSON.stringify(DEFAULT_MOCK_DATA));
  saveAppState(state);
};

// --- Aggregate Data Query Helpers ---

export const getDashboardStats = () => {
  const currentMonthTxns = state.transactions.filter(t => {
    const txnDate = new Date(t.date);
    const now = new Date();
    return txnDate.getMonth() === now.getMonth() && txnDate.getFullYear() === now.getFullYear();
  });
  
  const currentMonthCompletedTxns = currentMonthTxns.filter(t => t.status === "Completed");

  // Sum current month income and expenses
  const currentIncome = currentMonthCompletedTxns
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const currentExpenses = currentMonthCompletedTxns
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  
  // Calculate total balance from linked bank accounts
  const totalBalance = state.linkedAccounts.reduce((sum, a) => sum + a.balance, 0);
  
  // Savings (Income - Expenses)
  const currentSavings = currentIncome - currentExpenses;

  // Mock changes from last month
  const changes = {
    balance: { value: 4.8, type: "positive" }, // +4.8%
    income: { value: 12.3, type: "positive" }, // +12.3%
    expenses: { value: 2.1, type: "negative" }, // -2.1%
    savings: { value: 8.5, type: "positive" }  // +8.5%
  };

  return {
    totalBalance,
    currentIncome,
    currentExpenses,
    currentSavings,
    changes
  };
};

export const searchAndFilterTransactions = (query, filters = {}) => {
  let result = [...state.transactions];
  
  // 1. Text Search (name, id, notes)
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(t => 
      t.name.toLowerCase().includes(q) || 
      t.id.toLowerCase().includes(q) || 
      (t.notes && t.notes.toLowerCase().includes(q))
    );
  }
  
  // 2. Filters
  if (filters.type && filters.type !== "all") {
    result = result.filter(t => t.type === filters.type);
  }
  
  if (filters.category && filters.category !== "all") {
    result = result.filter(t => t.category === filters.category);
  }
  
  if (filters.status && filters.status !== "all") {
    result = result.filter(t => t.status === filters.status);
  }
  
  if (filters.startDate) {
    const start = new Date(filters.startDate);
    result = result.filter(t => new Date(t.date) >= start);
  }
  
  if (filters.endDate) {
    const end = new Date(filters.endDate);
    end.setHours(23, 59, 59, 999);
    result = result.filter(t => new Date(t.date) <= end);
  }
  
  // 3. Sorting
  if (filters.sortBy) {
    result.sort((a, b) => {
      if (filters.sortBy === "date-desc") {
        return new Date(b.date) - new Date(a.date);
      } else if (filters.sortBy === "date-asc") {
        return new Date(a.date) - new Date(b.date);
      } else if (filters.sortBy === "amount-desc") {
        return b.amount - a.amount;
      } else if (filters.sortBy === "amount-asc") {
        return a.amount - b.amount;
      } else if (filters.sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      } else if (filters.sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });
  } else {
    // default sort date-desc
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  
  return result;
};

export const getQuotes = () => state.quotes;

export const getFaqs = (query) => {
  if (!query) return state.faqArticles;
  const q = query.toLowerCase();
  return state.faqArticles.filter(f => 
    f.title.toLowerCase().includes(q) || 
    f.content.toLowerCase().includes(q) || 
    f.category.toLowerCase().includes(q)
  );
};
