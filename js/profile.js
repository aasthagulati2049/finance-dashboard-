/*
  FinTrack - Profile Settings Controller
  Handles editing profile info, sessions list, and delete account overlays.
*/

import { getAppState, updateUserPreferences, deleteUserAccount } from './data.js';
import { showToast, showModal, navigate } from './app.js';

const renderProfileView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div>
        <h1 class="text-h1">My Profile</h1>
        <p class="text-secondary-color" style="margin-top: 4px;">Update personal details and manage active sessions</p>
      </div>

      <div class="grid-cols-2-1">
        
        <!-- PROFILE EDIT FORM -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Account Details</h3>
          
          <form id="profile-edit-form" style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
            <div class="form-group">
              <label class="form-label" for="profile-name">Full Name</label>
              <input type="text" id="profile-name" class="form-control" value="${state.user.fullName}" required>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="profile-email">Email Address</label>
              <input type="email" id="profile-email" class="form-control" value="${state.user.email}" required>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="profile-phone">Phone Number</label>
              <input type="text" id="profile-phone" class="form-control" value="${state.user.phone}">
            </div>
            
            <div style="display: flex; gap: var(--spacing-md); justify-content: flex-end; margin-top: var(--spacing-md);">
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </div>
          </form>
        </div>

        <!-- ACTIVE SESSIONS -->
        <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
          <h3 class="text-h3">Security & Sessions</h3>
          
          <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
            <h4 class="text-h4" style="font-size: 13px;">Active Sessions</h4>
            ${state.user.sessions.map(s => `
              <div style="display: flex; gap: var(--spacing-sm); align-items: center; padding: 10px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md);">
                <i data-lucide="monitor" style="width: 18px; height: 18px; color: var(--text-secondary);"></i>
                <div style="flex: 1;">
                  <p style="font-weight: 600; font-size: 13px;">${s.device}</p>
                  <p class="text-sm text-secondary-color">${s.ip} • ${s.lastActive}</p>
                </div>
              </div>
            `).join("")}
          </div>
          
          <div style="border-top: 1px solid var(--color-border); padding-top: var(--spacing-md); margin-top: var(--spacing-md);">
            <button id="profile-delete-account-btn" class="btn btn-danger" style="width: 100%;">Delete Account</button>
          </div>
        </div>

      </div>

    </div>
  `;

  const form = document.getElementById('profile-edit-form');
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('profile-name').value.trim();
    const email = document.getElementById('profile-email').value.trim();
    const phone = document.getElementById('profile-phone').value.trim();

    updateUserPreferences({ fullName: name, email, phone });
    showToast("Profile Updated", "Your changes have been saved successfully.", "success");
    renderProfileView();
  };

  document.getElementById('profile-delete-account-btn').onclick = () => {
    const confirmMsg = document.getElementById('confirm-message');
    confirmMsg.textContent = "WARNING: Deleting your account will wipe out all local data permanently. Are you sure you want to proceed?";
    
    showModal('confirm-modal', () => {
      deleteUserAccount();
      sessionStorage.removeItem("fintrack_logged_in");
      showToast("Account Deleted", "Your profile records have been deleted.", "success");
      navigate('landing');
    });
  };

  if (window.lucide) window.lucide.createIcons();
};

window.app = window.app || {};
window.app.renderProfileView = renderProfileView;
export default renderProfileView;
