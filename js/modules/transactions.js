// Transactions module: recording and displaying transactions

const updateTransactionItemSelect = () => {
    const selectEl = document.getElementById('transaction-item');
    if (!selectEl) return;
    selectEl.innerHTML = '<option value="" disabled selected>Select Item</option>';
    window.inventory.forEach(item => {
        if (item.archived) return;
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = `${item.name} (SKU: ${item.sku}) - Stock: ${item.stock}${item.unit ? ' ' + item.unit : ''}`;
        selectEl.appendChild(option);
    });

    // Also refresh item filter options for transactions if available
    if (typeof window.populateTransactionFilters === 'function') window.populateTransactionFilters();
};

const renderTransactionHistory = () => {
    const historyEl = document.getElementById('transaction-history');
    const noTransactionsEl = document.getElementById('no-transactions');
    if (!historyEl || !noTransactionsEl) return;
    historyEl.innerHTML = '';

    // Read filter/sort controls
    const typeFilterEl = document.getElementById('tx-filter-type');
    const itemFilterEl = document.getElementById('tx-filter-item');
    const sortEl = document.getElementById('tx-sort');
    const typeFilter = typeFilterEl ? typeFilterEl.value : 'all';
    const itemFilter = itemFilterEl ? itemFilterEl.value : 'all';
    const sortBy = sortEl ? sortEl.value : 'date_desc';

    // Apply filters
    let filtered = window.transactions.slice();
    if (typeFilter && typeFilter !== 'all') filtered = filtered.filter(tx => tx.type === typeFilter);
    if (itemFilter && itemFilter !== 'all') filtered = filtered.filter(tx => tx.itemId === itemFilter);

    if (filtered.length === 0) {
        noTransactionsEl.classList.remove('hidden');
        return;
    }
    noTransactionsEl.classList.add('hidden');

    // Sorting
    const compareFuncs = {
        'date_desc': (a,b) => new Date(b.date) - new Date(a.date),
        'date_asc': (a,b) => new Date(a.date) - new Date(b.date),
        'quantity_desc': (a,b) => (b.quantity || 0) - (a.quantity || 0),
        'quantity_asc': (a,b) => (a.quantity || 0) - (b.quantity || 0),
        'item_az': (a,b) => {
            const an = (window.getItemById(a.itemId) && window.getItemById(a.itemId).name) || '';
            const bn = (window.getItemById(b.itemId) && window.getItemById(b.itemId).name) || '';
            return an.localeCompare(bn);
        },
        'item_za': (a,b) => {
            const an = (window.getItemById(a.itemId) && window.getItemById(a.itemId).name) || '';
            const bn = (window.getItemById(b.itemId) && window.getItemById(b.itemId).name) || '';
            return bn.localeCompare(an);
        }
    };

    filtered.sort(compareFuncs[sortBy] || compareFuncs['date_desc']);

    filtered.forEach(tx => {
        const item = window.getItemById(tx.itemId);
        // If item no longer exists (deleted), still show transaction with placeholder
        const itemName = item ? item.name : '—';

        const isSale = tx.type === 'sale';
        const isRestock = tx.type === 'restock';
        const isArchive = tx.type === 'archive';
        let typeClass, typeText;
        if (isSale) { typeClass = 'bg-red-100 text-red-700'; typeText = 'Sale'; }
        else if (isRestock) { typeClass = 'bg-green-100 text-green-700'; typeText = 'Restock'; }
        else if (isArchive) { typeClass = 'bg-gray-100 text-gray-700'; typeText = 'Archived'; }
        else { typeClass = 'bg-gray-100 text-gray-700'; typeText = (tx.type || '').toString().charAt(0).toUpperCase() + (tx.type || '').toString().slice(1); }

        const value = isSale ? tx.quantity * (item ? item.price : 0) : tx.quantity * (item ? item.cost : 0);

        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors';
        row.innerHTML = `
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${new Date(tx.date).toLocaleDateString()}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeClass}">${typeText}</span></td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${itemName}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">${tx.actorFirstName || '—'}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-right ${isSale ? 'text-red-600' : 'text-green-600'} font-semibold">${isSale ? '-' : '+'}${tx.quantity != null ? tx.quantity : '—'}${item && item.unit ? ' ' + item.unit : ''}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right hidden sm:table-cell">${window.formatCurrency(value)}</td>
        `;
        historyEl.appendChild(row);
    });
};

// Populate item filter select
const populateTransactionFilters = () => {
    const sel = document.getElementById('tx-filter-item');
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = '<option value="all">All Items</option>';
    window.inventory.forEach(item => {
        if (item.archived) return;
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = item.name + (item.sku ? ` (SKU: ${item.sku})` : '');
        sel.appendChild(opt);
    });
    // try to restore previous selection if still present
    if (prev) sel.value = prev;
};

const initTransactionsModule = () => {
    populateTransactionFilters();

    const typeEl = document.getElementById('tx-filter-type');
    const itemEl = document.getElementById('tx-filter-item');
    const sortEl = document.getElementById('tx-sort');
    const clearBtn = document.getElementById('tx-clear-filters');

    if (typeEl) typeEl.addEventListener('change', renderTransactionHistory);
    if (itemEl) itemEl.addEventListener('change', renderTransactionHistory);
    if (sortEl) sortEl.addEventListener('change', renderTransactionHistory);
    if (clearBtn) clearBtn.addEventListener('click', () => {
        if (typeEl) typeEl.value = 'all';
        if (itemEl) itemEl.value = 'all';
        if (sortEl) sortEl.value = 'date_desc';
        renderTransactionHistory();
    });
};

window.populateTransactionFilters = populateTransactionFilters;
window.initTransactionsModule = initTransactionsModule;

const handleTransactionSubmit = (event) => {
    event.preventDefault();

    const itemId = document.getElementById('transaction-item').value;
    const type = document.getElementById('transaction-type').value;
    const quantity = parseInt(document.getElementById('transaction-quantity').value);

    if (!itemId || !type || isNaN(quantity) || quantity <= 0) {
        console.error("Transaction validation failed.");
        return;
    }

    const item = window.getItemById(itemId);
    if (!item) {
        console.error("Item not found.");
        return;
    }

    if (type === 'sale') {
        if (item.stock < quantity) { console.error('Error: Cannot process sale. Insufficient stock.'); return; }
        item.stock -= quantity;
    } else if (type === 'restock') {
        item.stock += quantity;
    }

    window.transactions.push({ id: Date.now(), type, itemId, quantity, date: new Date().toISOString(), actorFirstName: window.getCurrentUserFirstName() });

    window.saveData();
    window.fullRender();
    event.target.reset();
    window.updateTransactionItemSelect();
};

window.updateTransactionItemSelect = updateTransactionItemSelect;
window.renderTransactionHistory = renderTransactionHistory;
window.handleTransactionSubmit = handleTransactionSubmit;

const renderArchivedItems = () => {
    const tbody = document.getElementById('archived-items');
    const noArchivedEl = document.getElementById('no-archived-items');
    if (!tbody || !noArchivedEl) return;
    tbody.innerHTML = '';

    const archivedItems = window.inventory.filter(i => i.archived);
    if (archivedItems.length === 0) {
        noArchivedEl.classList.remove('hidden');
        return;
    }
    noArchivedEl.classList.add('hidden');

    archivedItems.forEach(item => {
        const archives = window.transactions.filter(t => t.itemId === item.id && t.type === 'archive').sort((a,b) => new Date(b.date) - new Date(a.date));
        const tx = archives[0] || null;
        const dateText = tx ? new Date(tx.date).toLocaleDateString() : '—';
        const byText = tx ? (tx.actorFirstName || '—') : '—';
        // Show the stock quantity at the time of archiving (tx.quantity). Fall back to current item stock if missing.
        const qtyText = tx ? (tx.quantity != null ? `${tx.quantity}${item.unit ? ' ' + item.unit : ''}` : `${item.stock}${item.unit ? ' ' + item.unit : ''}`) : `${item.stock}${item.unit ? ' ' + item.unit : ''}`;

        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors';
        row.innerHTML = `
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${dateText}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.name}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">${byText}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-right">${qtyText}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button data-item-id="${item.id}" class="unarchive-btn py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Unarchive</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    document.querySelectorAll('.unarchive-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.itemId;
            unarchiveItem(id);
        };
    });

    lucide.createIcons();
};

const unarchiveItem = (itemId) => {
    const item = window.getItemById(itemId);
    if (!item) return;
    item.archived = false;
    window.transactions.push({ id: Date.now(), type: 'restore', itemId: item.id, quantity: 0, date: new Date().toISOString(), actorFirstName: window.getCurrentUserFirstName(), note: 'Restored from archive' });
    window.saveData();
    window.fullRender();
    window.showSFMessage(`${item.name} has been restored to inventory.`, 'Item Restored');
};

window.renderArchivedItems = renderArchivedItems;
window.unarchiveItem = unarchiveItem;
