/*
  FinTrack - Settings Preferences Controller
*/

import { getAppState, saveAppState, exportAllData, clearAllData } from './data.js';
import { showToast, navigate } from './app.js';

const renderSettingsView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div>
        <h1 class="text-h1">Preferences & Settings</h1>
        <p class="text-secondary-color" style="margin-top: 4px;">Customize configuration and data export choices</p>
      </div>

      <div class="grid-2">
        
        <!-- GENERAL CONFIG -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Regional & Language</h3>
          
          <div class="form-group">
            <label class="form-label" for="settings-currency">Preferred Currency</label>
            <select id="settings-currency" class="form-control">
              <option value="INR" ${state.user.currency === 'INR' ? 'selected' : ''}>INR (₹)</option>
              <option value="USD" ${state.user.currency === 'USD' ? 'selected' : ''}>USD ($)</option>
              <option value="EUR" ${state.user.currency === 'EUR' ? 'selected' : ''}>EUR (€)</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label" for="settings-lang">App Language</label>
            <select id="settings-lang" class="form-control">
              <option value="en" ${state.user.language === 'en' ? 'selected' : ''}>English</option>
              <option value="hi" ${state.user.language === 'hi' ? 'selected' : ''}>Hindi</option>
            </select>
          </div>
        </div>

        <!-- DATA PRIVACY -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Data & Portability</h3>
          <p class="text-sm text-secondary-color">You own your data. Download a complete JSON dump or wipe details locally.</p>
          
          <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-sm);">
            <button id="settings-export-btn" class="btn btn-secondary" style="flex: 1;">
              <i data-lucide="download"></i>
              <span>Export JSON</span>
            </button>
            <button id="settings-clear-btn" class="btn btn-danger" style="flex: 1;">
              <i data-lucide="trash-2"></i>
              <span>Clear Data</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;

  document.getElementById('settings-currency').onchange = (e) => {
    const val = e.target.value;
    state.user.currency = val;
    saveAppState(state);
    showToast("Currency Updated", `Standard currency is now set to ${val}.`, "success");
  };

  document.getElementById('settings-lang').onchange = (e) => {
    const val = e.target.value;
    state.user.language = val;
    saveAppState(state);
    showToast("Language Updated", `System language updated.`, "success");
  };

  document.getElementById('settings-export-btn').onclick = () => {
    const jsonStr = exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintrack_data_export.json`;
    a.click();
    showToast("Data Exported", "Your JSON file backup is ready.", "success");
  };

  document.getElementById('settings-clear-btn').onclick = () => {
    const confirmMsg = document.getElementById('confirm-message');
    confirmMsg.textContent = "Are you sure you want to restore default mock configurations? This wipes custom entries.";
    
    window.app.showModal('confirm-modal', () => {
      clearAllData();
      showToast("Data Restored", "All settings reverted to default mock states.", "success");
      navigate('dashboard');
    });
  };

  if (window.lucide) window.lucide.createIcons();
};

window.app = window.app || {};
window.app.renderSettingsView = renderSettingsView;
export default renderSettingsView;
