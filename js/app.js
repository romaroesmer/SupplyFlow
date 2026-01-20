// Application core: shared data, helpers and app initializer (moved from start.js)

// --- GLOBAL DATA STORE ---
window.inventory = JSON.parse(localStorage.getItem('inventory')) || [];
window.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
window.currentModule = localStorage.getItem('currentModule') || 'inventory';
window.nextItemId = window.inventory.length > 0 ? Math.max(...window.inventory.map(i => parseInt(i.id))) + 1 : 1;

// Helpers (copied from original start.js)
window.getInitialStock = (item) => {
    const restocks = window.transactions.filter(t => t.itemId === item.id && t.type === 'restock' && t.quantity != null && t.date);
    if (restocks.length === 0) return item.stock || 0;
    let earliest = restocks[0];
    for (const r of restocks) {
        if (new Date(r.date) < new Date(earliest.date)) earliest = r;
    }
    return earliest.quantity || 0;
};

window.getLowStockThreshold = (item) => {
    const initial = window.getInitialStock(item);
    if (!initial || initial <= 0) return 0;
    const raw = Math.ceil(initial * 0.3);
    return Math.max(1, raw);
};

window.formatCurrency = (value) => {
    return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);
};

window.saveData = () => {
    localStorage.setItem('inventory', JSON.stringify(window.inventory));
    localStorage.setItem('transactions', JSON.stringify(window.transactions));
    localStorage.setItem('currentModule', window.currentModule);
};

window.downloadBlob = (filename, content) => {
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
};

window.bufToB64 = (buf) => {
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
};
window.b64ToBuf = (b64) => {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
};

window.deriveKey = async (password, salt, iterations = 100000) => {
    const pwUtf8 = new TextEncoder().encode(password);
    const keyMaterial = await window.crypto.subtle.importKey('raw', pwUtf8, 'PBKDF2', false, ['deriveKey']);
    return await window.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};

window.encryptPayload = async (jsonString, password) => {
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await window.deriveKey(password, salt.buffer);
    const data = new TextEncoder().encode(jsonString);
    const ciphertext = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
    return {
        kdf: 'PBKDF2',
        iterations: 100000,
        alg: 'AES-GCM',
        salt: window.bufToB64(salt.buffer),
        iv: window.bufToB64(iv.buffer),
        ciphertext: window.bufToB64(ciphertext)
    };
};

window.decryptPayload = async (obj, password) => {
    const salt = window.b64ToBuf(obj.salt);
    const iv = window.b64ToBuf(obj.iv);
    const ct = window.b64ToBuf(obj.ciphertext);
    const key = await window.deriveKey(password, salt, obj.iterations || 100000);
    const plain = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
    return plain; // ArrayBuffer
};

window.openPassphraseModal = (mode = 'export', onConfirm) => {
    const modal = document.getElementById('sf-encrypt-modal');
    const title = document.getElementById('sf-encrypt-title');
    const desc = document.getElementById('sf-encrypt-desc');
    const pass = document.getElementById('sf-encrypt-pass');
    const passConfirm = document.getElementById('sf-encrypt-pass-confirm');
    const confirmBtn = document.getElementById('sf-encrypt-confirm');
    const cancelBtn = document.getElementById('sf-encrypt-cancel');
    const confirmRow = document.getElementById('sf-encrypt-confirm-row');

    pass.value = '';
    if (passConfirm) passConfirm.value = '';

    if (mode === 'export') {
        title.textContent = 'Encrypt Export';
        desc.textContent = 'Enter a passphrase to encrypt the exported file. Remember this passphrase; it cannot be recovered.';
        if (confirmRow) confirmRow.classList.remove('hidden');
    } else {
        title.textContent = 'Decrypt Import';
        desc.textContent = 'Enter the passphrase to decrypt the imported file.';
        if (confirmRow) confirmRow.classList.add('hidden');
    }

    const cleanup = () => { confirmBtn.onclick = null; cancelBtn.onclick = null; modal.classList.add('hidden'); };
    cancelBtn.onclick = () => cleanup();

    confirmBtn.onclick = async () => {
        const p = pass.value;
        const pc = passConfirm ? passConfirm.value : null;
        if (!p || p.length < 8) { window.showSFMessage('Passphrase must be at least 8 characters long.'); return; }
        if (mode === 'export' && p !== pc) { window.showSFMessage('Passphrases do not match.'); return; }
        cleanup();
        try { await onConfirm(p); } catch (err) { console.error('Passphrase handler error', err); window.showSFMessage('Operation failed. See console for details.'); }
    };

    modal.classList.remove('hidden');
    pass.focus();
};

window.showSFMessage = (msg, title = 'Notice') => {
    const modal = document.getElementById('sf-message-modal');
    const body = document.getElementById('sf-message-body');
    const heading = document.getElementById('sf-message-title');
    if (!modal || !body || !heading) return;
    body.textContent = msg;
    heading.textContent = title;
    modal.classList.remove('hidden');
};

window.closeSFMessage = () => { const m = document.getElementById('sf-message-modal'); if (m) m.classList.add('hidden'); };

window.exportDB = async (pass) => {
    try {
        const snapshot = { inventory: window.inventory, transactions: window.transactions, currentModule: window.currentModule, accounts: (function(){ try { const r = localStorage.getItem('supplyflow_accounts'); return r ? JSON.parse(r) : []; } catch(e){return [];}})(), timestamp: new Date().toISOString() };
        const payload = await window.encryptPayload(JSON.stringify(snapshot), pass);
        const filename = `supplyflow-db-encrypted-${new Date().toISOString().replace(/[:.]/g,'-')}.json`;
        window.downloadBlob(filename, JSON.stringify(payload, null, 2));
        window.showSFMessage('Encrypted export complete. Keep the passphrase safe.', 'Export Complete');
    } catch (err) {
        console.error('Encryption failed', err);
        window.showSFMessage('Encryption failed. See console for details.', 'Export Error');
    }
};

window.handleImportFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const obj = JSON.parse(e.target.result);
            if (obj && obj.ciphertext && obj.salt) {
                window.openPassphraseModal('import', async (pass) => {
                    try {
                        const decrypted = await window.decryptPayload(obj, pass);
                        const parsed = JSON.parse(new TextDecoder().decode(decrypted));
                        if (Array.isArray(parsed.inventory) && Array.isArray(parsed.transactions)) {
                            window.inventory = parsed.inventory;
                            window.transactions = parsed.transactions;
                            window.saveData();
                            window.fullRender();
                            if (Array.isArray(parsed.accounts)) {
                                try { localStorage.setItem('supplyflow_accounts', JSON.stringify(parsed.accounts)); } catch (err) { console.error('Failed to save accounts from import', err); }
                            }
                            window.showSFMessage('Encrypted import successful.', 'Import');
                        } else {
                            window.showSFMessage('Decrypted file does not contain valid inventory/transactions arrays.', 'Import Error');
                        }
                    } catch (err) {
                        console.error('Decryption failed', err);
                        window.showSFMessage('Failed to decrypt file. Incorrect passphrase or corrupted file.', 'Import Error');
                    }
                });
                return;
            }

            if (Array.isArray(obj.inventory) && Array.isArray(obj.transactions)) {
                window.inventory = obj.inventory;
                window.transactions = obj.transactions;
                window.saveData();
                window.fullRender();
                if (Array.isArray(obj.accounts)) {
                    try { localStorage.setItem('supplyflow_accounts', JSON.stringify(obj.accounts)); } catch (err) { console.error('Failed to save accounts from import', err); }
                }
                window.showSFMessage('Import successful.', 'Import');
            } else {
                window.showSFMessage('Imported file does not contain valid inventory/transactions arrays.', 'Import Error');
            }
        } catch (err) { console.error('Failed to parse imported JSON', err); window.showSFMessage('Failed to parse JSON file.', 'Import Error'); }
    };
    reader.readAsText(file);
};

window.getItemById = (id) => window.inventory.find(item => item.id === id);

// fullRender will call module render functions if they exist
window.fullRender = () => {
    if (typeof window.renderInventoryList === 'function') window.renderInventoryList();
    if (typeof window.updateTransactionItemSelect === 'function') window.updateTransactionItemSelect();
    if (typeof window.renderTransactionHistory === 'function') window.renderTransactionHistory();
    if (typeof window.renderArchivedItems === 'function') window.renderArchivedItems();
    if (typeof window.renderReports === 'function') window.renderReports();
};

window.switchModule = (moduleId) => {
    window.currentModule = moduleId;
    localStorage.setItem('currentModule', moduleId);

    document.querySelectorAll('.module-view').forEach(view => {
        view.classList.add('hidden');
    });
    const el = document.getElementById(`${moduleId}-module`);
    if (el) el.classList.remove('hidden');

    document.querySelectorAll('.nav-tab').forEach(tab => {
        const isSelected = tab.dataset.module === moduleId;
        tab.classList.toggle('bg-blue-600', isSelected);
        tab.classList.toggle('text-white', isSelected);
        tab.classList.toggle('bg-gray-200', !isSelected);
        tab.classList.toggle('text-gray-700', !isSelected);
    });

    window.fullRender();
    if (moduleId === 'settings' && typeof window.renderAccountConfig === 'function') window.renderAccountConfig();
};

window.getCurrentUser = () => {
    try { const raw = localStorage.getItem('supplyflow_currentUser'); return raw ? JSON.parse(raw) : null; } catch(e) { return null; }
};
window.getCurrentUserFirstName = () => {
    try { const u = window.getCurrentUser(); return u && u.name ? (u.name.split(' ')[0]) : ''; } catch(e) { return ''; }
};

// Init: wire DOM elements (forms, buttons) to handlers that modules provide
window.initApp = () => {
    // Module switching
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => window.switchModule(tab.dataset.module));
    });

    // Export / Import
    const exportBtn = document.getElementById('export-db-btn');
    const importBtn = document.getElementById('import-db-btn');
    const importInput = document.getElementById('import-db-input');
    if (exportBtn) exportBtn.addEventListener('click', () => window.openPassphraseModal('export', window.exportDB));
    if (importBtn) importBtn.addEventListener('click', () => importInput && importInput.click());
    if (importInput) importInput.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) window.handleImportFile(f); e.target.value = ''; });

    // Forms (modules must provide these handler functions)
    const invForm = document.getElementById('inventory-form');
    if (invForm && typeof window.handleInventorySubmit === 'function') invForm.addEventListener('submit', window.handleInventorySubmit);
    const txForm = document.getElementById('transaction-form');
    if (txForm && typeof window.handleTransactionSubmit === 'function') txForm.addEventListener('submit', window.handleTransactionSubmit);

    // Settings actions
    const resetBtn = document.getElementById('reset-data-btn');
    if (resetBtn && typeof window.handleResetData === 'function') resetBtn.addEventListener('click', window.handleResetData);
    const cpForm = document.getElementById('change-password-form');
    if (cpForm && typeof window.handleChangePassword === 'function') cpForm.addEventListener('submit', window.handleChangePassword);

    // Modal buttons (inventory module provides implementation)
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn && typeof window.closeModal === 'function') closeBtn.addEventListener('click', window.closeModal);
    const addBtn = document.getElementById('adjust-add-btn');
    if (addBtn && typeof window.handleAdjustment === 'function') addBtn.addEventListener('click', () => window.handleAdjustment(true));
    const removeBtn = document.getElementById('adjust-remove-btn');
    if (removeBtn && typeof window.handleAdjustment === 'function') removeBtn.addEventListener('click', () => window.handleAdjustment(false));
    const deleteBtn = document.getElementById('delete-item-btn');
    if (deleteBtn && typeof window.handleDelete === 'function') deleteBtn.addEventListener('click', window.handleDelete);

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => { window.location.href = 'login.html'; });

    // Message modal OK
    const msgOk = document.getElementById('sf-message-ok');
    if (msgOk) msgOk.addEventListener('click', window.closeSFMessage);

    // Encrypt modal cancel
    const encCancel = document.getElementById('sf-encrypt-cancel');
    if (encCancel) encCancel.addEventListener('click', () => document.getElementById('sf-encrypt-modal') && document.getElementById('sf-encrypt-modal').classList.add('hidden'));

    // Module-specific initializations
    if (typeof window.initInventoryModule === 'function') window.initInventoryModule();
    if (typeof window.initTransactionsModule === 'function') window.initTransactionsModule();
    if (typeof window.initReportsModule === 'function') window.initReportsModule();

    // Initial view
    window.switchModule(window.currentModule);
};
