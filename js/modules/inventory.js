// Inventory module: rendering and item actions

const renderInventoryList = () => {
    const listEl = document.getElementById('inventory-list');
    const noInventoryEl = document.getElementById('no-inventory');
    if (!listEl || !noInventoryEl) return;
    listEl.innerHTML = '';

    // Filters & Sort
    const searchEl = document.getElementById('inv-filter-search');
    const lowOnlyEl = document.getElementById('inv-filter-low');
    const sortEl = document.getElementById('inv-sort');
    const search = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const lowOnly = lowOnlyEl ? lowOnlyEl.checked : false;
    const sortBy = sortEl ? sortEl.value : 'name_az';

    // Prepare list
    let items = window.inventory.filter(i => !i.archived);

    if (search) items = items.filter(i => (i.name || '').toLowerCase().includes(search) || (i.sku || '').toLowerCase().includes(search));
    if (lowOnly) items = items.filter(i => i.stock <= window.getLowStockThreshold(i));

    if (items.length === 0) {
        noInventoryEl.classList.remove('hidden');
        return;
    }
    noInventoryEl.classList.add('hidden');

    const comparators = {
        'name_az': (a,b) => a.name.localeCompare(b.name),
        'name_za': (a,b) => b.name.localeCompare(a.name),
        'stock_desc': (a,b) => b.stock - a.stock,
        'stock_asc': (a,b) => a.stock - b.stock,
        'price_desc': (a,b) => b.price - a.price,
        'price_asc': (a,b) => a.price - b.price
    };

    items.sort(comparators[sortBy] || comparators['name_az']).forEach(item => {
        const stockClass = item.stock <= window.getLowStockThreshold(item) ? 'bg-red-100 text-red-700 font-semibold' : 'text-gray-900';

        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors';
        row.innerHTML = `
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.name}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.sku}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">${item.unit || ''}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-right ${stockClass}">
                ${item.stock} ${item.unit || ''}
            </td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${window.formatCurrency(item.cost)}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-right">${window.formatCurrency(item.price)}</td>
            <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button data-item-id="${item.id}" class="open-action-btn text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors" title="Adjust Stock">
                    <i data-lucide="square-pen" class="h-4 w-4"></i>
                </button>
            </td>
        `;
        listEl.appendChild(row);
    });
    lucide.createIcons();

    // Wire action buttons (in case they were added/changed)
    document.querySelectorAll('.open-action-btn').forEach(btn => {
        btn.onclick = (e) => {
            const id = btn.dataset.itemId;
            openModal(id);
        };
    });
};

const initInventoryModule = () => {
    const searchEl = document.getElementById('inv-filter-search');
    const lowOnlyEl = document.getElementById('inv-filter-low');
    const sortEl = document.getElementById('inv-sort');

    if (searchEl) searchEl.addEventListener('input', renderInventoryList);
    if (lowOnlyEl) lowOnlyEl.addEventListener('change', renderInventoryList);
    if (sortEl) sortEl.addEventListener('change', renderInventoryList);

    // Re-render on inventory updates by hooking saveData calls elsewhere (app.fullRender will call us).
};

window.renderInventoryList = renderInventoryList;
window.openModal = openModal;
window.closeModal = closeModal;
window.handleAdjustment = handleAdjustment;
window.handleDelete = handleDelete;
window.handleInventorySubmit = handleInventorySubmit;
window.initInventoryModule = initInventoryModule;

const modalEl = () => document.getElementById('action-modal');
let currentItemToAdjust = null;

const openModal = (itemId) => {
    currentItemToAdjust = window.getItemById(itemId);
    if (!currentItemToAdjust) return;

    const m = modalEl();
    if (!m) return;

    document.getElementById('modal-title').textContent = `Actions for: ${currentItemToAdjust.name}`;
    document.getElementById('modal-item-info').innerHTML = `
        SKU: ${currentItemToAdjust.sku}<br>
        Unit: ${currentItemToAdjust.unit || '—'}<br>
        Current Stock: <span class="${currentItemToAdjust.stock <= window.getLowStockThreshold(currentItemToAdjust) ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}">${currentItemToAdjust.stock} ${currentItemToAdjust.unit || ''}</span>
    `;
    document.getElementById('modal-item-sku').value = currentItemToAdjust.sku;
    document.getElementById('modal-adjustment-qty').value = '';

    m.classList.remove('hidden');
    lucide.createIcons();
};

const closeModal = () => {
    const m = modalEl();
    if (m) m.classList.add('hidden');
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

    window.transactions.push({
        id: Date.now(),
        type: isRestock ? 'restock' : 'sale',
        itemId: currentItemToAdjust.id,
        quantity: quantity,
        date: new Date().toISOString(),
        note: 'Manual Adjustment',
        actorFirstName: window.getCurrentUserFirstName()
    });

    window.saveData();
    window.fullRender();
    closeModal();
};

let pendingArchiveItem = null;

const openArchiveModal = (itemId) => {
    pendingArchiveItem = window.getItemById(itemId);
    if (!pendingArchiveItem) return;

    // Close the action modal if open
    closeModal();

    const modal = document.getElementById('archive-modal');
    if (!modal) return;

    document.getElementById('archive-item-name').textContent = pendingArchiveItem.name;
    document.getElementById('archive-item-stock').textContent = `${pendingArchiveItem.stock}${pendingArchiveItem.unit ? ' ' + pendingArchiveItem.unit : ''}`;
    document.getElementById('archive-note').value = '';

    modal.classList.remove('hidden');

    // Wire buttons
    document.getElementById('archive-cancel-btn').onclick = () => {
        modal.classList.add('hidden');
        pendingArchiveItem = null;
    };
    document.getElementById('archive-confirm-btn').onclick = () => confirmArchive();
};

const confirmArchive = () => {
    if (!pendingArchiveItem) return;
    const note = document.getElementById('archive-note').value.trim() || 'Archived';

    // Mark item as archived
    pendingArchiveItem.archived = true;

    // Record an archive transaction and capture the stock snapshot in quantity
    window.transactions.push({
        id: Date.now(),
        type: 'archive',
        itemId: pendingArchiveItem.id,
        quantity: pendingArchiveItem.stock,
        date: new Date().toISOString(),
        note,
        actorFirstName: window.getCurrentUserFirstName()
    });

    window.saveData();
    window.fullRender();

    document.getElementById('archive-modal').classList.add('hidden');
    pendingArchiveItem = null;
    window.showSFMessage('Item archived. You can restore it from Archived Items.', 'Item Archived');
};

const handleDelete = () => {
    if (!currentItemToAdjust) return;
    openArchiveModal(currentItemToAdjust.id);
};

// Export new functions (in case others call them)
window.openArchiveModal = openArchiveModal;
window.confirmArchive = confirmArchive;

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

    const existingItem = window.inventory.find(item => item.sku === sku);
    const actorFirst = window.getCurrentUserFirstName();

    if (existingItem) {
        existingItem.stock += stock;
        if (unit) existingItem.unit = unit;
        window.transactions.push({ id: Date.now(), type: 'restock', itemId: existingItem.id, quantity: stock, date: new Date().toISOString(), actorFirstName: actorFirst });
    } else {
        const newItem = { id: (window.nextItemId++).toString(), name, sku, unit: unit || '', stock, cost, price };
        window.inventory.push(newItem);
        window.transactions.push({ id: Date.now(), type: 'restock', itemId: newItem.id, quantity: stock, date: new Date().toISOString(), actorFirstName: actorFirst });
    }

    window.saveData();
    window.fullRender();
    event.target.reset();
};

// Export functions to global scope so app.js can call them
window.renderInventoryList = renderInventoryList;
window.openModal = openModal;
window.closeModal = closeModal;
window.handleAdjustment = handleAdjustment;
window.handleDelete = handleDelete;
window.handleInventorySubmit = handleInventorySubmit;
