// Reporting module

const renderReports = () => {
    let totalStockValue = 0;
    let totalRevenue = 0;
    let totalCostOfSales = 0;
    const salesByItem = {};

    window.inventory.forEach(item => {
        totalStockValue += item.stock * (item.cost || 0);
        salesByItem[item.id] = { name: item.name, unitsSold: 0, revenue: 0, cost: 0, sellers: {} };
    });

    window.transactions.filter(tx => tx.type === 'sale').forEach(tx => {
        const item = window.getItemById(tx.itemId);
        if (!item) return;
        const revenue = tx.quantity * item.price;
        const cost = tx.quantity * item.cost;
        totalRevenue += revenue;
        totalCostOfSales += cost;
        if (salesByItem[item.id]) {
            salesByItem[item.id].unitsSold += tx.quantity;
            salesByItem[item.id].revenue += revenue;
            salesByItem[item.id].cost += cost;
            // track sellers for this item
            salesByItem[item.id].sellers = salesByItem[item.id].sellers || {};
            const seller = tx.actorFirstName || '—';
            salesByItem[item.id].sellers[seller] = (salesByItem[item.id].sellers[seller] || 0) + tx.quantity;
            // track last sale date (keep most recent)
            const txDate = tx.date ? new Date(tx.date) : null;
            if (txDate) {
                if (!salesByItem[item.id].lastSale || new Date(salesByItem[item.id].lastSale) < txDate) {
                    salesByItem[item.id].lastSale = tx.date;
                }
            }
        }
    });

    const totalProfit = totalRevenue - totalCostOfSales;

    const kpiStock = document.getElementById('kpi-stock-value'); if (kpiStock) kpiStock.textContent = window.formatCurrency(totalStockValue);
    const kpiRevenue = document.getElementById('kpi-revenue'); if (kpiRevenue) kpiRevenue.textContent = window.formatCurrency(totalRevenue);
    const kpiProfit = document.getElementById('kpi-profit'); if (kpiProfit) kpiProfit.textContent = window.formatCurrency(totalProfit);

    const alertsListEl = document.getElementById('low-stock-alerts');
    const noAlertsEl = document.getElementById('no-alerts');
    if (alertsListEl) alertsListEl.innerHTML = '';

    const lowStockItems = window.inventory.filter(item => item.stock <= window.getLowStockThreshold(item));

    if (lowStockItems.length > 0) {
        if (noAlertsEl) noAlertsEl.classList.add('hidden');
        lowStockItems.forEach(item => {
            const listItem = document.createElement('li');
            listItem.className = 'p-3 bg-red-50 border-l-4 border-red-500 rounded-lg flex justify-between items-center';
            const threshold = window.getLowStockThreshold(item);
            listItem.innerHTML = `
                <span class="font-medium text-red-800">${item.name} (SKU: ${item.sku})</span>
                <span class="text-sm font-bold text-red-600">STOCK: ${item.stock} (Threshold: ${threshold})</span>
            `;
            alertsListEl.appendChild(listItem);
        });
    } else {
        if (noAlertsEl) noAlertsEl.classList.remove('hidden');
    }

    // Profitability table
    const reportBodyEl = document.getElementById('profitability-report-body');
    const noProfitDataEl = document.getElementById('no-profit-data');
    if (reportBodyEl) reportBodyEl.innerHTML = '';

    let soldItems = Object.values(salesByItem).filter(item => item.unitsSold > 0);

    // Ensure seller options are up-to-date, preserve current selection
    const sellerEl = document.getElementById('rp-filter-seller');
    const prevSeller = sellerEl ? sellerEl.value : null;
    if (typeof populateReportSellerFilter === 'function') populateReportSellerFilter();
    if (sellerEl && prevSeller) {
        // restore selection if still available
        try { sellerEl.value = prevSeller; } catch (e) { /* ignore */ }
    }

    // Apply report filters
    const searchEl = document.getElementById('rp-filter-search');
    const minUnitsEl = document.getElementById('rp-filter-min-units');
    const sortEl = document.getElementById('rp-sort');

    const search = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const seller = sellerEl ? sellerEl.value : 'all';
    const minUnits = minUnitsEl ? parseInt(minUnitsEl.value) || 0 : 0;
    const sortBy = sortEl ? sortEl.value : 'revenue_desc';

    if (search) soldItems = soldItems.filter(s => (s.name || '').toLowerCase().includes(search));
    if (seller && seller !== 'all') soldItems = soldItems.filter(s => s.sellers && (s.sellers[seller] || 0) > 0);
    if (minUnits) soldItems = soldItems.filter(s => s.unitsSold >= minUnits);

    if (soldItems.length > 0) {
        if (noProfitDataEl) noProfitDataEl.classList.add('hidden');

        const compareMap = {
            'revenue_desc': (a,b) => b.revenue - a.revenue,
            'revenue_asc': (a,b) => a.revenue - b.revenue,
            'profit_desc': (a,b) => (b.revenue - b.cost) - (a.revenue - a.cost),
            'profit_asc': (a,b) => (a.revenue - a.cost) - (b.revenue - b.cost),
            'units_desc': (a,b) => b.unitsSold - a.unitsSold,
            'units_asc': (a,b) => a.unitsSold - b.unitsSold,
            'last_desc': (a,b) => (b.lastSale ? new Date(b.lastSale) : 0) - (a.lastSale ? new Date(a.lastSale) : 0),
            'last_asc': (a,b) => (a.lastSale ? new Date(a.lastSale) : 0) - (b.lastSale ? new Date(b.lastSale) : 0),
            'item_az': (a,b) => a.name.localeCompare(b.name),
            'item_za': (a,b) => b.name.localeCompare(a.name)
        };

        soldItems.sort(compareMap[sortBy] || compareMap['revenue_desc']).forEach(data => {
            const profit = data.revenue - data.cost;
            const profitClass = profit >= 0 ? 'text-green-600' : 'text-red-600';

            // determine top seller for the item
            let topSeller = '—';
            if (data.sellers && Object.keys(data.sellers).length > 0) {
                const entries = Object.entries(data.sellers).sort((a,b) => b[1] - a[1]);
                topSeller = entries[0][0] || '—';
            }

            const lastSaleText = data.lastSale ? new Date(data.lastSale).toLocaleDateString() : '—';
            const row = document.createElement('tr');
            row.className = 'hover:bg-gray-50 transition-colors';
            row.innerHTML = `
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${data.name}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">${data.unitsSold}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">${lastSaleText}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">${topSeller}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${window.formatCurrency(data.revenue)}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right hidden sm:table-cell">${window.formatCurrency(data.cost)}</td>
                <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-bold text-right ${profitClass}">${window.formatCurrency(profit)}</td>
            `;
            reportBodyEl.appendChild(row);
        });
    } else {
        if (noProfitDataEl) noProfitDataEl.classList.remove('hidden');
    }
    lucide.createIcons();
};

const populateReportSellerFilter = () => {
    const sel = document.getElementById('rp-filter-seller');
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = '<option value="all">All Sellers</option>';
    const sellersMap = {};
    window.transactions.filter(t => t.type === 'sale').forEach(t => {
        const s = t.actorFirstName || '—';
        sellersMap[s] = (sellersMap[s] || 0) + (t.quantity || 0);
    });
    Object.keys(sellersMap).sort().forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = `${name} (${sellersMap[name]})`;
        sel.appendChild(opt);
    });
    if (prev) sel.value = prev;
};

const initReportsModule = () => {
    const searchEl = document.getElementById('rp-filter-search');
    const minUnitsEl = document.getElementById('rp-filter-min-units');
    const sellerEl = document.getElementById('rp-filter-seller');
    const sortEl = document.getElementById('rp-sort');

    if (searchEl) searchEl.addEventListener('input', renderReports);
    if (minUnitsEl) minUnitsEl.addEventListener('input', renderReports);
    if (sellerEl) sellerEl.addEventListener('change', renderReports);
    if (sortEl) sortEl.addEventListener('change', renderReports);

    populateReportSellerFilter();
};

window.renderReports = renderReports;
window.initReportsModule = initReportsModule;
