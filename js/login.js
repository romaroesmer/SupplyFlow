// State variables
let isLogin = true;
let step = 1;

// DOM elements
const form = document.getElementById('auth-form');
const titleEl = document.getElementById('form-title');
const subtitleEl = document.getElementById('form-subtitle');
const footerTextEl = document.getElementById('footer-text');
const messageBox = document.getElementById('message-box');
const messageTitleEl = document.getElementById('message-title');
const messageBodyEl = document.getElementById('message-body');

// --- Utility Functions ---

/** Shows a custom message box instead of using the forbidden alert() */
function showMessage(title, body) {
    messageTitleEl.textContent = title;
    messageBodyEl.textContent = body;
    messageBox.classList.remove('hidden');
}

/** Hides the custom message box */
function hideMessage() {
    messageBox.classList.add('hidden');
}

/** Toggles password visibility */
function togglePassword(event) {
    const input = event.currentTarget.previousElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        event.currentTarget.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" /></svg>';
    } else {
        input.type = 'password';
        event.currentTarget.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l16 16a1 1 0 001.414-1.414l-16-16zM10 12a2 2 0 00-2-2m2 0a2 2 0 012 2" clip-rule="evenodd" /><path d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zm11.758 1-3.6-3.615c-.496.06-1.028.024-1.503-.186l1.096 1.096a2 2 0 002.584 2.584z" /></svg>';
    }
}

/** Simple account store helpers (demo using localStorage) */
function getAccounts() {
    try {
        const raw = localStorage.getItem('supplyflow_accounts');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error('Failed to read accounts from localStorage', e);
        return [];
    }
}
function saveAccounts(accounts) {
    try {
        localStorage.setItem('supplyflow_accounts', JSON.stringify(accounts));
    } catch (e) {
        console.error('Failed to save accounts to localStorage', e);
    }
}

/** Helper to create standard form input fields */
function createInput(id, label, type = 'text', placeholder = '', isPassword = false) {
    const inputGroup = document.createElement('div');
    inputGroup.className = 'relative';

    const labelEl = document.createElement('label');
    labelEl.setAttribute('for', id);
    labelEl.className = 'block text-sm font-medium text-gray-700';
    labelEl.textContent = label;

    const inputEl = document.createElement('input');
    inputEl.type = type;
    inputEl.id = id;
    inputEl.name = id;
    inputEl.placeholder = placeholder;
    inputEl.className = 'mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-sf-primary focus:border-sf-primary sm:text-sm';
    inputEl.required = true;

    inputGroup.appendChild(labelEl);
    inputGroup.appendChild(inputEl);

    if (isPassword) {
        const toggle = document.createElement('span');
        toggle.className = 'password-toggle';
        toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l16 16a1 1 0 001.414-1.414l-16-16zM10 12a2 2 0 00-2-2m2 0a2 2 0 012 2" clip-rule="evenodd" /><path d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zm11.758 1-3.6-3.615c-.496.06-1.028.024-1.503-.186l1.096 1.096a2 2 0 002.584 2.584z" /></svg>';
        toggle.addEventListener('click', togglePassword);
        inputGroup.appendChild(toggle);
    }

    return inputGroup;
}

// --- Login Form Renderer ---

function renderLoginForm() {
    isLogin = true;
    titleEl.textContent = 'Welcome Back';
    subtitleEl.textContent = 'Access your supply chain management platform.';
    footerTextEl.innerHTML = `
        Don't have an account? 
        <button type="button" onclick="showRegister()" class="text-sf-primary font-medium hover:text-sf-secondary transition duration-150">
            Register Now
        </button>`;

    form.innerHTML = ''; // Clear previous content

    // 1. Email
    form.appendChild(createInput('login-email', 'Email Address', 'email', 'user@company.com'));

    // 2. Password (with toggle)
    form.appendChild(createInput('login-password', 'Password', 'password', '••••••••', true));

    // Forgot Password link
    const forgotPassword = document.createElement('div');
    forgotPassword.className = 'text-right';
    forgotPassword.innerHTML = `
        <button type="button" onclick="showMessage('Password Reset','This feature would initiate a secure email password reset flow.')" class="text-xs text-gray-500 hover:text-sf-primary transition duration-150">
            Forgot Password?
        </button>`;
    form.appendChild(forgotPassword);

    // Log In button
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sf-primary hover:bg-sf-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sf-primary transition duration-150 ease-in-out';
    submitButton.textContent = 'Log In';
    form.appendChild(submitButton);

    form.onsubmit = handleLoginSubmit;
}

// --- Registration Form Renderers ---

function renderRegistrationStep1() {
    step = 1;
    titleEl.textContent = 'Create Your Account';
    subtitleEl.textContent = 'Step 1 of 2: Your Credentials';
    footerTextEl.innerHTML = `
        Already have an account? 
        <button type="button" onclick="showLogin()" class="text-sf-primary font-medium hover:text-sf-secondary transition duration-150">
            Log In
        </button>`;
    form.innerHTML = ''; // Clear previous content

    // 1. Full Name
    form.appendChild(createInput('reg-name', 'Full Name', 'text', 'Juan Dela Cruz'));

    // 2. Company Name
    form.appendChild(createInput('reg-company', 'Company/Organization', 'text', 'Acme Logistics'));

    // 3. Work Email
    form.appendChild(createInput('reg-email', 'Work Email Address', 'email', 'juandelacruz@acme.com'));

    // 4. Password (with toggle)
    form.appendChild(createInput('reg-password', 'Password', 'password', '••••••••', true));
    // Add a simple password strength placeholder
    const strength = document.createElement('p');
    strength.className = 'text-xs text-gray-400 mt-[-0.5rem]';
    strength.textContent = 'Password must be at least 8 characters long.';
    form.appendChild(strength);

    // 5. Confirm Password (with toggle)
    form.appendChild(createInput('reg-confirm-password', 'Confirm Password', 'password', '••••••••', true));

    // If returning from step 2, pre-fill from pendingRegistration
    if (window.pendingRegistration) {
        try {
            const p = window.pendingRegistration;
            const elName = document.getElementById('reg-name'); if (elName) elName.value = p.name || '';
            const elCompany = document.getElementById('reg-company'); if (elCompany) elCompany.value = p.company || '';
            const elEmail = document.getElementById('reg-email'); if (elEmail) elEmail.value = p.email || '';
            const elPassword = document.getElementById('reg-password'); if (elPassword) elPassword.value = p.password || '';
            const elConfirm = document.getElementById('reg-confirm-password'); if (elConfirm) elConfirm.value = p.confirmPassword || '';
        } catch (e) { console.error('Failed to prefill registration step1', e); }
    }

    // Next button
    const nextButton = document.createElement('button');
    nextButton.type = 'button'; // Use button type to prevent form submit
    nextButton.className = 'w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sf-primary hover:bg-sf-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sf-primary transition duration-150 ease-in-out';
    nextButton.textContent = 'Next';
    nextButton.onclick = handleRegisterStep1;
    form.appendChild(nextButton);
}

function renderRegistrationStep2() {
    step = 2;
    titleEl.textContent = 'Tell Us About Your Role';
    subtitleEl.textContent = 'Step 2 of 2: Setup Details';

    form.innerHTML = ''; // Clear previous content

    // 1. Role/Title
    form.appendChild(createInput('reg-title', 'Your Job Title', 'text', 'Logistics Manager'));

    // 2. Industry/Sector (using a simple select for demo)
    const industryGroup = document.createElement('div');
    industryGroup.innerHTML = `
        <label for="reg-industry" class="block text-sm font-medium text-gray-700">Primary Industry</label>
        <select id="reg-industry" name="reg-industry" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-sf-primary focus:border-sf-primary sm:text-sm">
            <option value="" disabled selected>Select your industry</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="retail">Retail/E-commerce</option>
            <option value="healthcare">Healthcare</option>
            <option value="tech">Technology</option>
            <option value="other">Other</option>
        </select>
    `;
    form.appendChild(industryGroup);

    // 3. Terms of Service Checkbox
    const termsGroup = document.createElement('div');
    termsGroup.className = 'flex items-start';
    termsGroup.innerHTML = `
        <div class="flex items-center h-5">
            <input id="terms" name="terms" type="checkbox" required class="focus:ring-sf-primary h-4 w-4 text-sf-primary border-gray-300 rounded">
        </div>
        <div class="ml-3 text-sm">
            <label for="terms" class="font-medium text-gray-700">I agree to the 
                <a href="#" onclick="showMessage('Terms & Conditions', 'In a real app, this link would open the legal terms in a new tab.')" class="text-sf-primary hover:text-sf-secondary">Terms of Service</a> and 
                <a href="#" onclick="showMessage('Privacy Policy', 'This link would open the privacy policy.')" class="text-sf-primary hover:text-sf-secondary">Privacy Policy</a>.
            </label>
        </div>
    `;
    form.appendChild(termsGroup);

    // Prefill details from pendingRegistration (if any)
    if (window.pendingRegistration) {
        try {
            const p = window.pendingRegistration;
            const elTitle = document.getElementById('reg-title'); if (elTitle) elTitle.value = p.title || '';
            const elIndustry = document.getElementById('reg-industry'); if (elIndustry) elIndustry.value = p.industry || '';
            const elTerms = document.getElementById('terms'); if (elTerms) elTerms.checked = !!p.terms;
        } catch (e) { console.error('Failed to prefill registration step2', e); }
    }

    // Attach listeners to persist step 2 values as they change
    try {
        const elTitle = document.getElementById('reg-title');
        const elIndustry = document.getElementById('reg-industry');
        const elTerms = document.getElementById('terms');
        if (!window.pendingRegistration) window.pendingRegistration = {};
        if (elTitle) elTitle.addEventListener('input', (e) => { window.pendingRegistration.title = e.target.value; });
        if (elIndustry) elIndustry.addEventListener('change', (e) => { window.pendingRegistration.industry = e.target.value; });
        if (elTerms) elTerms.addEventListener('change', (e) => { window.pendingRegistration.terms = !!e.target.checked; });
    } catch (e) { console.error('Failed to attach registration step2 listeners', e); }

    // Button Group
    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'flex space-x-4';

    // Back button
    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'flex-1 py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sf-primary transition duration-150 ease-in-out';
    backButton.textContent = 'Back';
    backButton.onclick = renderRegistrationStep1;
    buttonGroup.appendChild(backButton);

    // Register button
    const registerButton = document.createElement('button');
    registerButton.type = 'submit';
    registerButton.className = 'flex-1 flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sf-primary hover:bg-sf-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sf-primary transition duration-150 ease-in-out';
    registerButton.textContent = 'Register';
    buttonGroup.appendChild(registerButton);

    form.appendChild(buttonGroup);

    form.onsubmit = handleRegisterSubmit;
}


// --- State Controllers ---

function showLogin() {
    isLogin = true;
    step = 1;
    renderLoginForm();
}

function showRegister() {
    isLogin = false;
    renderRegistrationStep1();
}


// --- Submission Handlers ---

function handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    if (!email || !password) {
        showMessage('Validation Error', 'Please enter your email and password.');
        return;
    }
    const accounts = getAccounts();
    const account = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!account) {
        showMessage('Account Not Found', 'No account is registered with that email. Please register first.');
        return;
    }
    if (account.password !== password) {
        showMessage('Invalid Credentials', 'The password you entered is incorrect.');
        return;
    }
    console.log(`Login successful for: ${email}. Redirecting to start.html`);
    // Persist current user and set restore prompt + open inventory on next load
    try { localStorage.setItem('supplyflow_currentUser', JSON.stringify({ email: account.email, name: account.name, company: account.company || '' })); } catch(e) { console.error('Failed to save current user', e); }
    try { localStorage.setItem('supplyflow_showRestorePrompt', 'true'); } catch(e) {}
    try { localStorage.setItem('supplyflow_openInventoryOnNextLoad', '1'); } catch(e) {}
    // Redirect to the dashboard page
    window.location.href = 'start.html';
}

function handleRegisterStep1() {
    // Simple front-end validation
    const name = document.getElementById('reg-name') ? document.getElementById('reg-name').value : '';
    const company = document.getElementById('reg-company') ? document.getElementById('reg-company').value : '';
    const email = document.getElementById('reg-email') ? document.getElementById('reg-email').value : '';
    const password = document.getElementById('reg-password') ? document.getElementById('reg-password').value : '';
    const confirmPassword = document.getElementById('reg-confirm-password') ? document.getElementById('reg-confirm-password').value : '';

    if (!name || !company || !email || !password || !confirmPassword) {
        showMessage('Validation Error', 'Please fill in all required fields.');
        return;
    }

    if (password.length < 8) {
        showMessage('Validation Error', 'Password must be at least 8 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        showMessage('Validation Error', 'Password and Confirm Password do not match.');
        return;
    }

    // Persist step 1 values so we don't lose them when rendering step 2
    window.pendingRegistration = { name, company, email, password, confirmPassword };

    // If validation passes, move to step 2
    renderRegistrationStep2();
}

function handleRegisterSubmit(event) {
    event.preventDefault();
    // Read from DOM if available, otherwise fallback to pendingRegistration saved in step 1
    const name = (document.getElementById('reg-name') && document.getElementById('reg-name').value.trim()) || (window.pendingRegistration && window.pendingRegistration.name) || '';
    const company = (document.getElementById('reg-company') && document.getElementById('reg-company').value.trim()) || (window.pendingRegistration && window.pendingRegistration.company) || '';
    const email = (document.getElementById('reg-email') && document.getElementById('reg-email').value.trim()) || (window.pendingRegistration && window.pendingRegistration.email) || '';
    const password = (document.getElementById('reg-password') && document.getElementById('reg-password').value) || (window.pendingRegistration && window.pendingRegistration.password) || '';
    const title = document.getElementById('reg-title') ? document.getElementById('reg-title').value.trim() : '';
    const industry = document.getElementById('reg-industry') ? document.getElementById('reg-industry').value : '';
    const terms = document.getElementById('terms') ? document.getElementById('terms').checked : !!(window.pendingRegistration && window.pendingRegistration.terms);

    if (!name || !company || !email || !password) {
        showMessage('Validation Error', 'Missing registration data. Please complete all fields.');
        return;
    }

    // Check duplicate
    const accounts = getAccounts();
    if (accounts.find(a => a.email.toLowerCase() === email.toLowerCase())) {
        showMessage('Already Registered', 'An account with this email already exists. Please log in.');
        setTimeout(showLogin, 1500);
        return;
    }

    // Save account (note: this is demo-only; do not store plain passwords in production)
    accounts.push({ name, company, email, password, title, industry, createdAt: new Date().toISOString() });
    saveAccounts(accounts);

    // Clear pending registration to avoid stale data
    try { window.pendingRegistration = null; } catch(e){}

    showMessage('Registration Complete', 'Your SupplyFlow account has been created! You can now log in.');
    // After successful registration, redirect to login page
    setTimeout(showLogin, 2000);
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', showLogin);
