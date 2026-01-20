// Old bundled file moved into modular files under js/app.js and js/modules/
// This file is kept as a placeholder for backward compatibility but is intentionally left small.
console.warn('js/start.js is deprecated; modules are now under js/app.js and js/modules/*');

    { id: '1', name: 'Premium Coffee Beans', sku: 'CFB-P001', stock: 45, unit: 'kg', cost: 480.00, price: 850.00 },
    { id: '2', name: 'Reusable Water Bottle', sku: 'RWB-A005', stock: 80, unit: 'pcs', cost: 280.00, price: 650.00 },
    { id: '3', name: 'Ceramic Mug', sku: 'CMG-B012', stock: 110, unit: 'pcs', cost: 175.00, price: 549.00 },
    { id: '4', name: 'Espresso Machine Filter', sku: 'EMF-C020', stock: 30, unit: 'pcs', cost: 850.00, price: 1400.00 },
    { id: '5', name: 'Organic Tea Leaves', sku: 'TEA-O101', stock: 25, unit: 'kg', cost: 250.00, price: 420.00 },
    { id: '6', name: 'Ground Coffee', sku: 'CFB-G002', stock: 60, unit: 'kg', cost: 400.00, price: 720.00 },
    { id: '7', name: 'Coffee Filters (paper)', sku: 'CFF-P003', stock: 500, unit: 'pcs', cost: 2.00, price: 5.00 },
    { id: '8', name: 'Insulated Travel Mug', sku: 'TMG-I009', stock: 30, unit: 'pcs', cost: 320.00, price: 590.00 },
    { id: '9', name: 'Loose Leaf Tea Tin', sku: 'TIN-L004', stock: 40, unit: 'pcs', cost: 120.00, price: 220.00 },
    { id: '10', name: 'Sugar Packets', sku: 'SGR-P010', stock: 1000, unit: 'pcs', cost: 0.50, price: 1.00 },
    { id: '11', name: 'Milk Powder 1kg', sku: 'MLK-P001', stock: 20, unit: 'kg', cost: 220.00, price: 420.00 },
    { id: '12', name: 'Chocolate Syrup 750ml', sku: 'CHO-S750', stock: 25, unit: 'pcs', cost: 140.00, price: 260.00 },
    { id: '13', name: 'Espresso Shot Glass', sku: 'ESG-S001', stock: 15, unit: 'pcs', cost: 65.00, price: 120.00 },
    { id: '14', name: 'Barista Apron', sku: 'APR-B002', stock: 12, unit: 'pcs', cost: 180.00, price: 350.00 },
    { id: '15', name: 'Coffee Grinder Burr', sku: 'GBR-200', stock: 5, unit: 'pcs', cost: 1200.00, price: 1990.00 },
    { id: '16', name: 'Kettle Electric', sku: 'KET-E010', stock: 6, unit: 'pcs', cost: 750.00, price: 1300.00 },
    { id: '17', name: 'Saucer Plate', sku: 'SAP-P006', stock: 70, unit: 'pcs', cost: 45.00, price: 95.00 },
    { id: '18', name: 'Tea Infuser', sku: 'TIF-I003', stock: 35, unit: 'pcs', cost: 95.00, price: 180.00 },
    { id: '19', name: 'Cup Lid', sku: 'CLD-L007', stock: 450, unit: 'pcs', cost: 1.50, price: 4.00 },
    { id: '20', name: 'Napkins (Pack)', sku: 'NPK-P020', stock: 200, unit: 'packs', cost: 30.00, price: 60.00 },
];

let transactions = JSON.parse(localStorage.getItem('transactions')) || [
    { id: Date.now() + 1, type: 'restock', itemId: '1', quantity: 45, date: new Date(Date.now() - 20 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 2, type: 'restock', itemId: '2', quantity: 80, date: new Date(Date.now() - 19 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 3, type: 'restock', itemId: '3', quantity: 110, date: new Date(Date.now() - 18 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 4, type: 'restock', itemId: '4', quantity: 30, date: new Date(Date.now() - 17 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 5, type: 'restock', itemId: '5', quantity: 25, date: new Date(Date.now() - 16 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 6, type: 'restock', itemId: '6', quantity: 60, date: new Date(Date.now() - 15 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 7, type: 'restock', itemId: '7', quantity: 500, date: new Date(Date.now() - 14 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 8, type: 'restock', itemId: '8', quantity: 30, date: new Date(Date.now() - 13 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 9, type: 'restock', itemId: '9', quantity: 40, date: new Date(Date.now() - 12 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 10, type: 'restock', itemId: '10', quantity: 1000, date: new Date(Date.now() - 11 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 11, type: 'restock', itemId: '11', quantity: 20, date: new Date(Date.now() - 10 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 12, type: 'restock', itemId: '12', quantity: 25, date: new Date(Date.now() - 9 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 13, type: 'restock', itemId: '13', quantity: 15, date: new Date(Date.now() - 8 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 14, type: 'restock', itemId: '14', quantity: 12, date: new Date(Date.now() - 7 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 15, type: 'restock', itemId: '15', quantity: 5, date: new Date(Date.now() - 6 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 16, type: 'restock', itemId: '16', quantity: 6, date: new Date(Date.now() - 5 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 17, type: 'restock', itemId: '17', quantity: 70, date: new Date(Date.now() - 4 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 18, type: 'restock', itemId: '18', quantity: 35, date: new Date(Date.now() - 3 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 19, type: 'restock', itemId: '19', quantity: 450, date: new Date(Date.now() - 2 * 86400000).toISOString(), actorFirstName: 'Romar' },
    { id: Date.now() + 20, type: 'restock', itemId: '20', quantity: 200, date: new Date(Date.now() - 1 * 86400000).toISOString(), actorFirstName: 'Romar' },
];

let currentModule = localStorage.getItem('currentModule') || 'inventory';
// If we just logged in, prefer showing the Inventory tab on first load
if (localStorage.getItem('supplyflow_openInventoryOnNextLoad')) {
    currentModule = 'inventory';
    try { localStorage.removeItem('supplyflow_openInventoryOnNextLoad'); } catch(e) {}
    try { localStorage.setItem('currentModule', 'inventory'); } catch(e) {}
}
let nextItemId = inventory.length > 0 ? Math.max(...inventory.map(i => parseInt(i.id))) + 1 : 1;

// STOCK_ALERT_THRESHOLD = 10;
// Low-stock threshold is now based on 30% of the item's initial stock.
// Helper: determine initial stock from the earliest restock transaction for the item
const getInitialStock = (item) => {
    const restocks = transactions.filter(t => t.itemId === item.id && t.type === 'restock' && t.quantity != null && t.date);
    if (restocks.length === 0) return item.stock || 0;
    let earliest = restocks[0];
    for (const r of restocks) {
        if (new Date(r.date) < new Date(earliest.date)) earliest = r;
    }
    return earliest.quantity || 0;
};

const getLowStockThreshold = (item) => {
    const initial = getInitialStock(item);
    if (!initial || initial <= 0) return 0;
    const raw = Math.ceil(initial * 0.3);
    return Math.max(1, raw);
};

// --- HELPER FUNCTIONS ---

const formatCurrency = (value) => {
    // Updated to use Philippine Peso (PHP) with 'en-PH' locale
    return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);
};

const saveData = () => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('currentModule', currentModule);
};

// --- Export/Import & Encryption Helpers ---
const downloadBlob = (filename, content) => {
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

const bufToB64 = (buf) => {
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
};
const b64ToBuf = (b64) => {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
};

const deriveKey = async (password, salt, iterations = 100000) => {
    const pwUtf8 = new TextEncoder().encode(password);
    const keyMaterial = await window.crypto.subtle.importKey('raw', pwUtf8, 'PBKDF2', false, ['deriveKey']);
    return await window.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};

const encryptPayload = async (jsonString, password) => {
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt.buffer);
    const data = new TextEncoder().encode(jsonString);
    const ciphertext = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
    return {
        kdf: 'PBKDF2',
        iterations: 100000,
        alg: 'AES-GCM',
        salt: bufToB64(salt.buffer),
        iv: bufToB64(iv.buffer),
        ciphertext: bufToB64(ciphertext)
    };
};

const decryptPayload = async (obj, password) => {
    const salt = b64ToBuf(obj.salt);
    const iv = b64ToBuf(obj.iv);
    const ct = b64ToBuf(obj.ciphertext);
    const key = await deriveKey(password, salt, obj.iterations || 100000);
    const plain = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
    return plain; // ArrayBuffer
};

// Modal helpers for passphrase entry
const openPassphraseModal = (mode = 'export', onConfirm) => {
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
        if (!p || p.length < 8) { showSFMessage('Passphrase must be at least 8 characters long.'); return; }
        if (mode === 'export' && p !== pc) { showSFMessage('Passphrases do not match.'); return; }
        cleanup();
        try { await onConfirm(p); } catch (err) { console.error('Passphrase handler error', err); showSFMessage('Operation failed. See console for details.'); }
    };

    modal.classList.remove('hidden');
    pass.focus();
};

const showSFMessage = (msg, title = 'Notice') => {
    const modal = document.getElementById('sf-message-modal');
    document.getElementById('sf-message-body').textContent = msg;
    document.getElementById('sf-message-title').textContent = title;
    modal.classList.remove('hidden');
};

const closeSFMessage = () => { document.getElementById('sf-message-modal').classList.add('hidden'); };

// Export (encrypted) DB using a passphrase
const exportDB = async (pass) => {
    try {
        const snapshot = { inventory, transactions, currentModule, accounts: (function(){ try { const r = localStorage.getItem('supplyflow_accounts'); return r ? JSON.parse(r) : []; } catch(e){return [];}})(), timestamp: new Date().toISOString() };
        const payload = await encryptPayload(JSON.stringify(snapshot), pass);
        const filename = `supplyflow-db-encrypted-${new Date().toISOString().replace(/[:.]/g,'-')}.json`;
        downloadBlob(filename, JSON.stringify(payload, null, 2));
        showSFMessage('Encrypted export complete. Keep the passphrase safe.', 'Export Complete');
    } catch (err) {
        console.error('Encryption failed', err);
        showSFMessage('Encryption failed. See console for details.', 'Export Error');
    }
};

// Import file handler: supports plain and encrypted payloads
const handleImportFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const obj = JSON.parse(e.target.result);
            // Detect encrypted structure
            if (obj && obj.ciphertext && obj.salt) {
                openPassphraseModal('import', async (pass) => {
                    try {
                        const decrypted = await decryptPayload(obj, pass);
                        const parsed = JSON.parse(new TextDecoder().decode(decrypted));
                        if (Array.isArray(parsed.inventory) && Array.isArray(parsed.transactions)) {
                            inventory = parsed.inventory;
                            transactions = parsed.transactions;
                            saveData();
                            fullRender();
                            if (Array.isArray(parsed.accounts)) {
                                try { localStorage.setItem('supplyflow_accounts', JSON.stringify(parsed.accounts)); } catch (err) { console.error('Failed to save accounts from import', err); }
                            }
                            showSFMessage('Encrypted import successful.', 'Import');
                        } else {
                            showSFMessage('Decrypted file does not contain valid inventory/transactions arrays.', 'Import Error');
                        }
                    } catch (err) {
                        console.error('Decryption failed', err);
                        showSFMessage('Failed to decrypt file. Incorrect passphrase or corrupted file.', 'Import Error');
                    }
                });
                return;
            }

            // Plain JSON import
            if (Array.isArray(obj.inventory) && Array.isArray(obj.transactions)) {
                inventory = obj.inventory;
                transactions = obj.transactions;
                saveData();
                fullRender();
                if (Array.isArray(obj.accounts)) {
                    try { localStorage.setItem('supplyflow_accounts', JSON.stringify(obj.accounts)); } catch (err) { console.error('Failed to save accounts from import', err); }
                }
                showSFMessage('Import successful.', 'Import');
            } else {
                showSFMessage('Imported file does not contain valid inventory/transactions arrays.', 'Import Error');
            }
        } catch (err) { console.error('Failed to parse imported JSON', err); showSFMessage('Failed to parse JSON file.', 'Import Error'); }
    };
    reader.readAsText(file);
};

const getItemById = (id) => inventory.find(item => item.id === id);

// --- RENDER FUNCTIONS ---

const renderInventoryList = () => {
    const listEl = document.getElementById('inventory-list');
    const noInventoryEl = document.getElementById('no-inventory');
    listEl.innerHTML = '';

    if (inventory.length === 0) {
        noInventoryEl.classList.remove('hidden');
        return;
    }
    noInventoryEl.classList.add('hidden');

    inventory.sort((a, b) => a.name.localeCompare(b.name)).forEach(item => {
        if (item.archived) return; // Skip archived items from the main inventory view
        const stockClass = item.stock <= getLowStockThreshold(item) ? 'bg-red-100 text-red-700 font-semibold' : 'text-gray-900';

        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors';
        row.innerHTML = `
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.name}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.sku}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">${item.unit || ''}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-right ${stockClass}">
                ${item.stock} ${item.unit || ''}
            </td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${formatCurrency(item.cost)}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-right">${formatCurrency(item.price)}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onclick="openModal('${item.id}')" class="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors" title="Adjust Stock">
                    <i data-lucide="square-pen" class="h-4 w-4"></i>
                </button>
            </td>
        `;
        listEl.appendChild(row);
    });
    lucide.createIcons(); // Re-render icons after adding new HTML
};

const renderTransactionHistory = () => {
    const historyEl = document.getElementById('transaction-history');
    const noTransactionsEl = document.getElementById('no-transactions');
    historyEl.innerHTML = '';

    if (transactions.length === 0) {
        noTransactionsEl.classList.remove('hidden');
        return;
    }
    noTransactionsEl.classList.add('hidden');

    // Sort by date descending
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(tx => {
        const item = getItemById(tx.itemId);
        if (!item) return; // Skip if item was deleted

        const isSale = tx.type === 'sale';
        const isRestock = tx.type === 'restock';
        const isArchive = tx.type === 'archive';
        let typeClass, typeText;
        if (isSale) { typeClass = 'bg-red-100 text-red-700'; typeText = 'Sale'; }
        else if (isRestock) { typeClass = 'bg-green-100 text-green-700'; typeText = 'Restock'; }
        else if (isArchive) { typeClass = 'bg-gray-100 text-gray-700'; typeText = 'Archived'; }
        else { typeClass = 'bg-gray-100 text-gray-700'; typeText = (tx.type || '').toString().charAt(0).toUpperCase() + (tx.type || '').toString().slice(1); }

        // Calculate value for display (Revenue for Sale, Cost for Restock)
        const value = isSale ? tx.quantity * item.price : tx.quantity * item.cost;

        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors';
        row.innerHTML = `
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${new Date(tx.date).toLocaleDateString()}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeClass}">
                    ${typeText}
                </span>
            </td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.name}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">${tx.actorFirstName || '—'}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-right ${isSale ? 'text-red-600' : 'text-green-600'} font-semibold">${isSale ? '-' : '+'}${tx.quantity}${item.unit ? ' ' + item.unit : ''}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right hidden sm:table-cell">${formatCurrency(value)}</td>
        `;
        historyEl.appendChild(row);
    });
};

const updateTransactionItemSelect = () => {
    const selectEl = document.getElementById('transaction-item');
    selectEl.innerHTML = '<option value="" disabled selected>Select Item</option>';
    inventory.forEach(item => {
        if (item.archived) return; // Do not include archived items as selectable targets
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = `${item.name} (SKU: ${item.sku}) - Stock: ${item.stock}${item.unit ? ' ' + item.unit : ''}`;
        selectEl.appendChild(option);
    });
};

const renderReports = () => {
    let totalStockValue = 0;
    let totalRevenue = 0;
    let totalCostOfSales = 0;
    const salesByItem = {}; // { itemId: { unitsSold: N, revenue: R, cost: C } }

    // 1. Process Inventory for Stock Value
    inventory.forEach(item => {
        totalStockValue += item.stock * item.cost;
        salesByItem[item.id] = { name: item.name, unitsSold: 0, revenue: 0, cost: 0 };
    });

    // 2. Process Transactions for Revenue and Profit
    transactions.filter(tx => tx.type === 'sale').forEach(tx => {
        const item = getItemById(tx.itemId);
        if (!item) return;

        const revenue = tx.quantity * item.price;
        const cost = tx.quantity * item.cost;

        totalRevenue += revenue;
        totalCostOfSales += cost;

        if (salesByItem[item.id]) {
            salesByItem[item.id].unitsSold += tx.quantity;
            salesByItem[item.id].revenue += revenue;
            salesByItem[item.id].cost += cost;
        }
    });

    const totalProfit = totalRevenue - totalCostOfSales;

    // Update KPIs
    document.getElementById('kpi-stock-value').textContent = formatCurrency(totalStockValue);
    document.getElementById('kpi-revenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('kpi-profit').textContent = formatCurrency(totalProfit);

    // Render Low Stock Alerts
    const alertsListEl = document.getElementById('low-stock-alerts');
    const noAlertsEl = document.getElementById('no-alerts');
    alertsListEl.innerHTML = '';

    const lowStockItems = inventory.filter(item => item.stock <= getLowStockThreshold(item));

    if (lowStockItems.length > 0) {
        noAlertsEl.classList.add('hidden');
        lowStockItems.forEach(item => {
            const listItem = document.createElement('li');
            listItem.className = 'p-3 bg-red-50 border-l-4 border-red-500 rounded-lg flex justify-between items-center';
            const threshold = getLowStockThreshold(item);
            listItem.innerHTML = `
                <span class="font-medium text-red-800">${item.name} (SKU: ${item.sku})</span>
                <span class="text-sm font-bold text-red-600">STOCK: ${item.stock} (Threshold: ${threshold})</span>
            `;
            alertsListEl.appendChild(listItem);
        });
    } else {
        noAlertsEl.classList.remove('hidden');
    }

    // Render Profitability Report
    const reportBodyEl = document.getElementById('profitability-report-body');
    const noProfitDataEl = document.getElementById('no-profit-data');
    reportBodyEl.innerHTML = '';

    const soldItems = Object.values(salesByItem).filter(item => item.unitsSold > 0);

    if (soldItems.length > 0) {
        noProfitDataEl.classList.add('hidden');
        soldItems.sort((a, b) => b.revenue - a.revenue).forEach(data => {
            const profit = data.revenue - data.cost;
            const profitClass = profit >= 0 ? 'text-green-600' : 'text-red-600';

            const row = document.createElement('tr');
            row.className = 'hover:bg-gray-50 transition-colors';
            row.innerHTML = `
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${data.name}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">${data.unitsSold}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${formatCurrency(data.revenue)}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${formatCurrency(data.cost)}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-bold text-right ${profitClass}">${formatCurrency(profit)}</td>
            `;
            reportBodyEl.appendChild(row);
        });
    } else {
        noProfitDataEl.classList.remove('hidden');
    }
    lucide.createIcons();
};

const fullRender = () => {
    renderInventoryList();
    updateTransactionItemSelect();
    renderTransactionHistory();
    renderReports();
};

// --- MODULE SWITCHING LOGIC ---

const switchModule = (moduleId) => {
    currentModule = moduleId;
    localStorage.setItem('currentModule', moduleId);

    document.querySelectorAll('.module-view').forEach(view => {
        view.classList.add('hidden');
    });
    document.getElementById(`${moduleId}-module`).classList.remove('hidden');

    document.querySelectorAll('.nav-tab').forEach(tab => {
        const isSelected = tab.dataset.module === moduleId;
        tab.classList.toggle('bg-blue-600', isSelected);
        tab.classList.toggle('text-white', isSelected);
        tab.classList.toggle('bg-gray-200', !isSelected);
        tab.classList.toggle('text-gray-700', !isSelected);
    });

    // Re-render everything relevant for the new view
    fullRender();
    // When entering Settings, refresh account info
    if (moduleId === 'settings') renderAccountConfig();
};

// --- ACCOUNT HELPERS & SETTINGS ACTIONS ---
const getCurrentUser = () => {
    try { const raw = localStorage.getItem('supplyflow_currentUser'); return raw ? JSON.parse(raw) : null; } catch(e) { return null; }
};

const getCurrentUserFirstName = () => {
    try { const u = getCurrentUser(); return u && u.name ? (u.name.split(' ')[0]) : ''; } catch(e) { return ''; }
};

const renderAccountConfig = () => {
    const u = getCurrentUser();
    const nameEl = document.getElementById('acct-name');
    const compEl = document.getElementById('acct-company');
    const emailEl = document.getElementById('acct-email');
    const formEl = document.getElementById('change-password-form');
    if (u) {
        nameEl.textContent = u.name || '';
        compEl.textContent = u.company || '';
        emailEl.textContent = u.email || '';
        if (formEl) formEl.classList.remove('hidden');
    } else {
        nameEl.textContent = '—';
        compEl.textContent = '—';
        emailEl.textContent = '—';
        if (formEl) formEl.classList.add('hidden');
    }
};

const handleChangePassword = (e) => {
    e.preventDefault();
    const current = (document.getElementById('current-password') && document.getElementById('current-password').value) || '';
    const nw = (document.getElementById('new-password') && document.getElementById('new-password').value) || '';
    const confirm = (document.getElementById('confirm-new-password') && document.getElementById('confirm-new-password').value) || '';
    if (!current || !nw || !confirm) { showSFMessage('Please fill in all password fields.'); return; }
    if (nw.length < 8) { showSFMessage('New password must be at least 8 characters long.'); return; }
    if (nw !== confirm) { showSFMessage('New passwords do not match.'); return; }

    const u = getCurrentUser();
    if (!u || !u.email) { showSFMessage('No user is currently logged in.'); return; }

    let accounts = [];
    try { const raw = localStorage.getItem('supplyflow_accounts'); accounts = raw ? JSON.parse(raw) : []; } catch(e) { accounts = []; }
    const idx = accounts.findIndex(a => a.email && a.email.toLowerCase() === u.email.toLowerCase());
    if (idx === -1) { showSFMessage('Account not found.'); return; }
    const acc = accounts[idx];
    if (acc.password !== current) { showSFMessage('Current password is incorrect.'); return; }

    acc.password = nw;
    accounts[idx] = acc;
    try { localStorage.setItem('supplyflow_accounts', JSON.stringify(accounts)); } catch(e){ console.error(e); showSFMessage('Failed to save new password.'); return; }

    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-new-password').value = '';
    showSFMessage('Your password has been updated.', 'Password Updated');
};

const handleResetData = () => {
    if (!confirm('This will export an encrypted RESET file and then permanently remove all stock data (inventory and transactions). Proceed?')) return;
    // Ask for passphrase to encrypt exported reset snapshot
    openPassphraseModal('export', async (pass) => {
        try {
            const snapshot = { inventory, transactions, currentModule, accounts: (function(){ try { const r = localStorage.getItem('supplyflow_accounts'); return r ? JSON.parse(r) : []; } catch(e){return [];}})(), timestamp: new Date().toISOString() };
            const payload = await encryptPayload(JSON.stringify(snapshot), pass);
            const filename = `RESET-${new Date().toISOString().replace(/[:.]/g,'-')}.json`;
            downloadBlob(filename, JSON.stringify(payload, null, 2));
        } catch (err) {
            console.error('Failed to export reset snapshot', err);
            showSFMessage('Failed to export RESET file. Aborting reset.', 'Reset Error');
            return;
        }

        // Clear only stock data
        inventory = [];
        transactions = [];
        nextItemId = 1;
        try { localStorage.removeItem('supplyflow_lastSnapshot'); } catch(e){}
        saveData();
        fullRender();
        showSFMessage('Stock data has been reset.', 'Reset Complete');
    });
};

// --- FORM HANDLERS ---

const handleInventorySubmit = (event) => {
    event.preventDefault();

    const name = document.getElementById('item-name').value.trim();
    const sku = document.getElementById('item-sku').value.trim();
    const unit = document.getElementById('item-unit') ? document.getElementById('item-unit').value.trim() : '';
    const stock = parseInt(document.getElementById('item-stock').value);
    const cost = parseFloat(document.getElementById('item-cost').value);
    const price = parseFloat(document.getElementById('item-price').value);

    if (!name || !sku || isNaN(stock) || isNaN(cost) || isNaN(price)) {
        console.error("Form validation failed.");
        return;
    }

    const existingItem = inventory.find(item => item.sku === sku);
    const actorFirst = (function(){ try { const u = getCurrentUser(); return u && u.name ? (u.name.split(' ')[0]) : ''; } catch(e){return '';}})();

    if (existingItem) {
        // Manually Adjust Count (Restock)
        existingItem.stock += stock;
        // If a unit was provided, update it
        if (unit) existingItem.unit = unit;
        transactions.push({
            id: Date.now(),
            type: 'restock',
            itemId: existingItem.id,
            quantity: stock,
            date: new Date().toISOString(),
            actorFirstName: actorFirst
        });
        console.log(`Adjusted stock for ${existingItem.name}. New stock: ${existingItem.stock}`);
    } else {
        // Register New Item
        const newItem = {
            id: (nextItemId++).toString(),
            name,
            sku,
            unit: unit || '',
            stock,
            cost,
            price
        };
        inventory.push(newItem);
        // Record initial stock as a restock transaction for traceability
        transactions.push({
            id: Date.now(),
            type: 'restock',
            itemId: newItem.id,
            quantity: stock,
            date: new Date().toISOString(),
            actorFirstName: actorFirst
        });
        console.log(`Registered new item: ${newItem.name}`);
    }

    saveData();
    fullRender();
    event.target.reset(); // Clear the form
};

const handleTransactionSubmit = (event) => {
    event.preventDefault();

    const itemId = document.getElementById('transaction-item').value;
    const type = document.getElementById('transaction-type').value;
    const quantity = parseInt(document.getElementById('transaction-quantity').value);

    if (!itemId || !type || isNaN(quantity) || quantity <= 0) {
        console.error("Transaction validation failed.");
        return;
    }

    const item = getItemById(itemId);
    if (!item) {
        console.error("Item not found.");
        return;
    }

    if (type === 'sale') {
        if (item.stock < quantity) {
            // NOTE: Using console.error instead of alert() for UI constraints.
            console.error('Error: Cannot process sale. Insufficient stock.'); 
            return;
        }
        item.stock -= quantity;
    } else if (type === 'restock') {
        item.stock += quantity;
    }

    transactions.push({
        id: Date.now(),
        type,
        itemId,
        quantity,
        date: new Date().toISOString(),
        actorFirstName: getCurrentUserFirstName()
    });

    saveData();
    fullRender();
    event.target.reset();
    updateTransactionItemSelect(); // Update stock count in the select list
};

// --- LOGOUT FUNCTION ---
const handleLogout = () => {
    // Redirects to the specified start page
    window.location.href = 'login.html';
};

// --- MODAL LOGIC (Adjust/Delete) ---

const modalEl = document.getElementById('action-modal');
let currentItemToAdjust = null;

const openModal = (itemId) => {
    currentItemToAdjust = getItemById(itemId);
    if (!currentItemToAdjust) return;

    document.getElementById('modal-title').textContent = `Actions for: ${currentItemToAdjust.name}`;
    document.getElementById('modal-item-info').innerHTML = `
        SKU: ${currentItemToAdjust.sku}<br>
        Unit: ${currentItemToAdjust.unit || '—'}<br>
        Current Stock: <span class="${currentItemToAdjust.stock <= getLowStockThreshold(currentItemToAdjust) ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}">${currentItemToAdjust.stock} ${currentItemToAdjust.unit || ''}</span>
    `;
    document.getElementById('modal-item-sku').value = currentItemToAdjust.sku;
    document.getElementById('modal-adjustment-qty').value = '';

    modalEl.classList.remove('hidden');
    lucide.createIcons(); // Re-render icons inside the modal
};

const closeModal = () => {
    modalEl.classList.add('hidden');
    currentItemToAdjust = null;
};

const handleAdjustment = (isRestock) => {
    const qtyInput = document.getElementById('modal-adjustment-qty');
    const quantity = parseInt(qtyInput.value);

    if (!currentItemToAdjust || isNaN(quantity) || quantity <= 0) {
        console.error("Invalid adjustment quantity or item.");
        return;
    }

    if (!isRestock) {
        if (currentItemToAdjust.stock < quantity) {
            console.error('Error: Cannot remove stock. Insufficient stock.');
            return;
        }
        currentItemToAdjust.stock -= quantity;
    } else {
        currentItemToAdjust.stock += quantity;
    }

    // Record transaction for manual adjustment
    transactions.push({
        id: Date.now(),
        type: isRestock ? 'restock' : 'sale', // Use sale/restock type for reporting consistency
        itemId: currentItemToAdjust.id,
        quantity: quantity,
        date: new Date().toISOString(),
        note: 'Manual Adjustment',
        actorFirstName: (function(){ try { const u = getCurrentUser(); return u && u.name ? (u.name.split(' ')[0]) : ''; } catch(e){return '';}})()
    });

    saveData();
    fullRender();
    closeModal();
};

const handleDelete = () => {
    if (!currentItemToAdjust) return;

    // In a real app, this would use a custom confirmation modal
    if (window.confirm(`Archive item: ${currentItemToAdjust.name}? The item will be hidden from inventory but kept in records.`)) {
        // Mark item as archived instead of removing it
        currentItemToAdjust.archived = true;
        // Record an archive transaction for audit
        transactions.push({
            id: Date.now(),
            type: 'archive',
            itemId: currentItemToAdjust.id,
            quantity: 0,
            date: new Date().toISOString(),
            note: 'Archived',
            actorFirstName: getCurrentUserFirstName()
        });

        saveData();
        fullRender();
        closeModal();
        showSFMessage('Item archived. You can restore it by re-registering or via import.', 'Item Archived');
    }
};

// --- INITIALIZATION ---

const initApp = () => {
    // Event Listeners for Module Switching
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchModule(tab.dataset.module));
    });

    // Wire Export / Import
    const exportBtn = document.getElementById('export-db-btn');
    const importBtn = document.getElementById('import-db-btn');
    const importInput = document.getElementById('import-db-input');
    if (exportBtn) exportBtn.addEventListener('click', () => openPassphraseModal('export', exportDB));
    if (importBtn) importBtn.addEventListener('click', () => importInput && importInput.click());
    if (importInput) importInput.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) handleImportFile(f); e.target.value = ''; });

    // Event Listeners for Forms
    document.getElementById('inventory-form').addEventListener('submit', handleInventorySubmit);
    document.getElementById('transaction-form').addEventListener('submit', handleTransactionSubmit);

    // Settings actions wiring
    const resetBtn = document.getElementById('reset-data-btn');
    if (resetBtn) resetBtn.addEventListener('click', handleResetData);
    const cpForm = document.getElementById('change-password-form');
    if (cpForm) cpForm.addEventListener('submit', handleChangePassword);

    // Event Listeners for Modal
    document.getElementById('close-modal-btn').addEventListener('click', closeModal);
    document.getElementById('adjust-add-btn').addEventListener('click', () => handleAdjustment(true));
    document.getElementById('adjust-remove-btn').addEventListener('click', () => handleAdjustment(false));
    document.getElementById('delete-item-btn').addEventListener('click', handleDelete);

    // Event Listener for Logout Button
    document.getElementById('logout-btn').addEventListener('click', handleLogout);

    // Wire message modal OK
    const msgOk = document.getElementById('sf-message-ok');
    if (msgOk) msgOk.addEventListener('click', closeSFMessage);

    // Wire encrypt modal cancel (safety in case invoked directly)
    const encCancel = document.getElementById('sf-encrypt-cancel');
    if (encCancel) encCancel.addEventListener('click', () => document.getElementById('sf-encrypt-modal').classList.add('hidden'));

    // Initial view setup and data render
    switchModule(currentModule);
};
