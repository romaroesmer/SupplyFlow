// Settings module: account and data actions

const renderAccountConfig = () => {
    const u = window.getCurrentUser();
    const nameEl = document.getElementById('acct-name');
    const compEl = document.getElementById('acct-company');
    const emailEl = document.getElementById('acct-email');
    const formEl = document.getElementById('change-password-form');
    if (u) {
        if (nameEl) nameEl.textContent = u.name || '';
        if (compEl) compEl.textContent = u.company || '';
        if (emailEl) emailEl.textContent = u.email || '';
        if (formEl) formEl.classList.remove('hidden');
    } else {
        if (nameEl) nameEl.textContent = '—';
        if (compEl) compEl.textContent = '—';
        if (emailEl) emailEl.textContent = '—';
        if (formEl) formEl.classList.add('hidden');
    }
};

const handleChangePassword = (e) => {
    e.preventDefault();
    const current = (document.getElementById('current-password') && document.getElementById('current-password').value) || '';
    const nw = (document.getElementById('new-password') && document.getElementById('new-password').value) || '';
    const confirm = (document.getElementById('confirm-new-password') && document.getElementById('confirm-new-password').value) || '';
    if (!current || !nw || !confirm) { window.showSFMessage('Please fill in all password fields.'); return; }
    if (nw.length < 8) { window.showSFMessage('New password must be at least 8 characters long.'); return; }
    if (nw !== confirm) { window.showSFMessage('New passwords do not match.'); return; }

    const u = window.getCurrentUser();
    if (!u || !u.email) { window.showSFMessage('No user is currently logged in.'); return; }

    let accounts = [];
    try { const raw = localStorage.getItem('supplyflow_accounts'); accounts = raw ? JSON.parse(raw) : []; } catch(e) { accounts = []; }
    const idx = accounts.findIndex(a => a.email && a.email.toLowerCase() === u.email.toLowerCase());
    if (idx === -1) { window.showSFMessage('Account not found.'); return; }
    const acc = accounts[idx];
    if (acc.password !== current) { window.showSFMessage('Current password is incorrect.'); return; }

    acc.password = nw;
    accounts[idx] = acc;
    try { localStorage.setItem('supplyflow_accounts', JSON.stringify(accounts)); } catch(e){ console.error(e); window.showSFMessage('Failed to save new password.'); return; }

    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-new-password').value = '';
    window.showSFMessage('Your password has been updated.', 'Password Updated');
};

const handleResetData = () => {
    if (!confirm('This will export an encrypted RESET file and then permanently remove all stock data (inventory and transactions). Proceed?')) return;
    window.openPassphraseModal('export', async (pass) => {
        try {
            const snapshot = { inventory: window.inventory, transactions: window.transactions, currentModule: window.currentModule, accounts: (function(){ try { const r = localStorage.getItem('supplyflow_accounts'); return r ? JSON.parse(r) : []; } catch(e){return [];}})(), timestamp: new Date().toISOString() };
            const payload = await window.encryptPayload(JSON.stringify(snapshot), pass);
            const filename = `RESET-${new Date().toISOString().replace(/[:.]/g,'-')}.json`;
            window.downloadBlob(filename, JSON.stringify(payload, null, 2));
        } catch (err) {
            console.error('Failed to export reset snapshot', err);
            window.showSFMessage('Failed to export RESET file. Aborting reset.', 'Reset Error');
            return;
        }

        // Clear only stock data
        window.inventory = [];
        window.transactions = [];
        window.nextItemId = 1;
        try { localStorage.removeItem('supplyflow_lastSnapshot'); } catch(e){}
        window.saveData();
        window.fullRender();
        window.showSFMessage('Stock data has been reset.', 'Reset Complete');
    });
};

window.renderAccountConfig = renderAccountConfig;
window.handleChangePassword = handleChangePassword;
window.handleResetData = handleResetData;
