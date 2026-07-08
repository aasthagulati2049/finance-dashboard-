/*
  FinTrack - Authentication View Controller
  Form builders, password metrics, and mock validation flows.
*/

import { getAppState, saveAppState, updateUserPreferences } from './data.js';
import { navigate, showToast } from './app.js';

// --- Password Strength Evaluator ---
const checkPasswordStrength = (pass) => {
  if (pass.length === 0) return { pct: 0, text: "", color: "transparent" };
  
  let score = 0;
  if (pass.length >= 6) score += 1;
  if (pass.length >= 10) score += 1;
  if (/[A-Z]/.test(pass)) score += 1;
  if (/[0-9]/.test(pass)) score += 1;
  if (/[^A-Za-z0-9]/.test(pass)) score += 1;

  if (score <= 2) return { pct: 33, text: "Weak", color: "var(--color-danger-red)" };
  if (score <= 4) return { pct: 66, text: "Fair", color: "var(--color-warning-orange)" };
  return { pct: 100, text: "Strong", color: "var(--color-success-green)" };
};

const renderAuthView = (mode = 'login') => {
  const container = document.getElementById('view-auth');
  if (!container) return;

  if (mode === 'login') {
    container.innerHTML = `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div style="display: inline-flex; align-items: center; gap: var(--spacing-sm); margin-bottom: var(--spacing-sm);">
              <div class="logo-icon">F</div>
              <span class="logo-text" style="font-size: 24px;">FinTrack</span>
            </div>
            <h2 class="auth-title">Welcome Back</h2>
            <p class="auth-subtitle">Sign in to monitor your financial health</p>
          </div>
          
          <form id="login-form">
            <div class="form-group">
              <label class="form-label" for="login-email">Email Address</label>
              <input type="email" id="login-email" class="form-control" placeholder="you@example.com" required>
              <span id="login-email-error" class="form-error-msg" style="display: none;"></span>
            </div>
            
            <div class="form-group">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <label class="form-label" for="login-password">Password</label>
                <a href="#" id="forgot-password-link" style="font-size: 12px; font-weight: 500;">Forgot password?</a>
              </div>
              <div style="position: relative; width: 100%;">
                <input type="password" id="login-password" class="form-control" placeholder="••••••••" required>
                <button type="button" id="password-toggle" class="icon-btn" style="position: absolute; right: 8px; top: 2px; width: 36px; height: 36px;">
                  <i data-lucide="eye" style="width: 18px; height: 18px;"></i>
                </button>
              </div>
              <span id="login-pass-error" class="form-error-msg" style="display: none;"></span>
            </div>
            
            <div class="form-group" style="flex-direction: row; justify-content: space-between; align-items: center; margin-top: var(--spacing-md);">
              <label class="checkbox-group">
                <input type="checkbox" id="login-remember">
                <span class="text-sm text-secondary-color">Remember me</span>
              </label>
            </div>
            
            <button type="submit" id="login-submit-btn" class="btn btn-primary" style="width: 100%; height: 44px; margin-top: var(--spacing-md);">
              <span>Sign In</span>
            </button>
          </form>
          
          <div class="auth-divider">or sign in with</div>
          
          <button id="google-login-btn" class="btn btn-secondary" style="width: 100%; height: 44px;">
            <i data-lucide="chrome" style="width: 18px; height: 18px;"></i>
            <span>Google</span>
          </button>
          
          <p class="text-sm text-secondary-color" style="text-align: center; margin-top: var(--spacing-lg);">
            Don't have an account? <a href="#" id="go-to-signup" style="font-weight: 600;">Sign Up</a>
          </p>
        </div>
      </div>
    `;

    // --- Login Handlers ---
    const form = document.getElementById('login-form');
    const submitBtn = document.getElementById('login-submit-btn');
    const passwordInput = document.getElementById('login-password');
    const emailInput = document.getElementById('login-email');
    const toggleBtn = document.getElementById('password-toggle');
    
    // Toggle password text visibility
    toggleBtn.onclick = (e) => {
      e.preventDefault();
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      const icon = type === 'password' ? 'eye' : 'eye-off';
      toggleBtn.querySelector('i').setAttribute('data-lucide', icon);
      if (window.lucide) window.lucide.createIcons();
    };

    form.onsubmit = (e) => {
      e.preventDefault();
      
      // Inline Validation
      let isValid = true;
      
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();
      
      const emailError = document.getElementById('login-email-error');
      const passError = document.getElementById('login-pass-error');
      
      emailError.style.display = 'none';
      passError.style.display = 'none';
      emailInput.classList.remove('error');
      passwordInput.classList.remove('error');

      if (!email.includes('@')) {
        emailInput.classList.add('error');
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = 'block';
        isValid = false;
      }
      
      if (password.length < 4) {
        passwordInput.classList.add('error');
        passError.textContent = "Password must be at least 4 characters.";
        passError.style.display = 'block';
        isValid = false;
      }

      if (!isValid) return;

      // Show spinner on submit button
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="btn-spinner"></span>`;
      
      // Simulate API verification
      setTimeout(() => {
        // Pre-linked email logins or new logins
        sessionStorage.setItem("fintrack_logged_in", "true");
        
        // If they enter a specific email, update name
        const state = getAppState();
        let name = "Aastha Gulati";
        if (email.toLowerCase() === 'admin@fintrack.com') {
          name = "Admin Principal";
          state.user.fullName = name;
          state.user.email = email;
          saveAppState(state);
        } else if (email !== state.user.email) {
          state.user.email = email;
          state.user.fullName = "Guest User";
          saveAppState(state);
        }
        
        // Load header credentials
        document.getElementById('user-dropdown-name').textContent = state.user.fullName;
        document.getElementById('user-dropdown-email').textContent = state.user.email;
        document.getElementById('avatar-initials').textContent = state.user.fullName.split(" ").map(w => w[0]).join("");
        
        const isAdmin = state.user.email === 'admin@fintrack.com' || state.user.isAdmin;
        document.getElementById('admin-dropdown-item').style.display = isAdmin ? 'flex' : 'none';

        showToast("Welcome Back!", `Signed in successfully as ${state.user.fullName}.`, "success");
        navigate('dashboard');
      }, 1000);
    };

    // Google Sign in Mock
    document.getElementById('google-login-btn').onclick = () => {
      sessionStorage.setItem("fintrack_logged_in", "true");
      showToast("Signed In", "Authenticated successfully using Google.", "success");
      navigate('dashboard');
    };

    document.getElementById('go-to-signup').onclick = (e) => {
      e.preventDefault();
      navigate('signup');
    };
    
    document.getElementById('forgot-password-link').onclick = (e) => {
      e.preventDefault();
      showToast("Reset Link Sent", "If this email is registered, we have sent a reset password link.", "info");
    };

  } else if (mode === 'signup') {
    container.innerHTML = `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div style="display: inline-flex; align-items: center; gap: var(--spacing-sm); margin-bottom: var(--spacing-sm);">
              <div class="logo-icon">F</div>
              <span class="logo-text" style="font-size: 24px;">FinTrack</span>
            </div>
            <h2 class="auth-title">Create Account</h2>
            <p class="auth-subtitle">Join us to start optimizing your money</p>
          </div>
          
          <form id="signup-form">
            <div class="form-group">
              <label class="form-label" for="signup-name">Full Name</label>
              <input type="text" id="signup-name" class="form-control" placeholder="Aastha Gulati" required>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="signup-email">Email Address</label>
              <input type="email" id="signup-email" class="form-control" placeholder="you@example.com" required>
              <span id="signup-email-error" class="form-error-msg" style="display: none;"></span>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="signup-password">Password</label>
              <input type="password" id="signup-password" class="form-control" placeholder="Min. 6 characters" required>
              <!-- Strength meter -->
              <div class="password-strength-bar">
                <div id="strength-meter-fill" class="password-strength-fill"></div>
              </div>
              <span id="strength-meter-text" class="password-strength-text"></span>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="signup-confirm">Confirm Password</label>
              <input type="password" id="signup-confirm" class="form-control" placeholder="Re-enter password" required>
              <span id="signup-confirm-error" class="form-error-msg" style="display: none;"></span>
            </div>
            
            <button type="submit" id="signup-submit-btn" class="btn btn-primary" style="width: 100%; height: 44px; margin-top: var(--spacing-md);">
              <span>Create Account</span>
            </button>
          </form>
          
          <div class="auth-divider">or sign up with</div>
          
          <button id="google-signup-btn" class="btn btn-secondary" style="width: 100%; height: 44px;">
            <i data-lucide="chrome" style="width: 18px; height: 18px;"></i>
            <span>Google</span>
          </button>
          
          <p class="text-sm text-secondary-color" style="text-align: center; margin-top: var(--spacing-lg);">
            Already have an account? <a href="#" id="go-to-login" style="font-weight: 600;">Sign In</a>
          </p>
        </div>
      </div>
    `;

    // --- Signup Handlers ---
    const form = document.getElementById('signup-form');
    const submitBtn = document.getElementById('signup-submit-btn');
    const nameInput = document.getElementById('signup-name');
    const emailInput = document.getElementById('signup-email');
    const passwordInput = document.getElementById('signup-password');
    const confirmInput = document.getElementById('signup-confirm');
    const meterFill = document.getElementById('strength-meter-fill');
    const meterText = document.getElementById('strength-meter-text');

    // Real-time password strength meter
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      const res = checkPasswordStrength(val);
      meterFill.style.width = `${res.pct}%`;
      meterFill.style.backgroundColor = res.color;
      meterText.textContent = res.text ? `Password Strength: ${res.text}` : "";
      meterText.style.color = res.color;
    });

    form.onsubmit = (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirm = confirmInput.value;
      
      const emailError = document.getElementById('signup-email-error');
      const confirmError = document.getElementById('signup-confirm-error');
      
      emailError.style.display = 'none';
      confirmError.style.display = 'none';
      emailInput.classList.remove('error');
      confirmInput.classList.remove('error');

      if (!email.includes('@')) {
        emailInput.classList.add('error');
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = 'block';
        isValid = false;
      }

      if (password.length < 6) {
        isValid = false;
        showToast("Password Too Short", "Password must be at least 6 characters.", "error");
      }
      
      if (password !== confirm) {
        confirmInput.classList.add('error');
        confirmError.textContent = "Passwords do not match.";
        confirmError.style.display = 'block';
        isValid = false;
      }

      if (!isValid) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="btn-spinner"></span>`;

      setTimeout(() => {
        // Create preferences session
        sessionStorage.setItem("fintrack_logged_in", "true");
        updateUserPreferences({
          fullName: nameInput.value.trim(),
          email: email
        });

        const state = getAppState();
        document.getElementById('user-dropdown-name').textContent = state.user.fullName;
        document.getElementById('user-dropdown-email').textContent = state.user.email;
        document.getElementById('avatar-initials').textContent = state.user.fullName.split(" ").map(w => w[0]).join("");
        
        // Hide Admin tab for new registers
        document.getElementById('admin-dropdown-item').style.display = 'none';

        showToast("Account Created", "Welcome to FinTrack! Your financial dashboard is ready.", "success");
        navigate('dashboard');
      }, 1000);
    };

    // Google signup
    document.getElementById('google-signup-btn').onclick = () => {
      sessionStorage.setItem("fintrack_logged_in", "true");
      showToast("Account Created", "Signed up successfully using Google credentials.", "success");
      navigate('dashboard');
    };

    document.getElementById('go-to-login').onclick = (e) => {
      e.preventDefault();
      navigate('login');
    };
  }

  if (window.lucide) window.lucide.createIcons();
};

window.app = window.app || {};
window.app.renderAuthView = renderAuthView;
export default renderAuthView;
