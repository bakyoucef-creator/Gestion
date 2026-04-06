/* ═══════════════════════════════════════════════════════════════
   StockPro ERP — Core Logic
   Navigation · Data Engine · Stock Movements · KPI Counters
   Orders Pipeline · Reports · Modals · Toasts · Search
═══════════════════════════════════════════════════════════════ */

'use strict';

// ═══════════════════════════════════
//  MOCK DATA ENGINE
// ═══════════════════════════════════

const DB = {

  products: [
    { id:1,  name:'Robe Bohème Été',   sku:'SKU-0042', category:'Vêtements Femme', brand:'Zara',   variants:4,  stock:38,  reserved:5,  delivery:8,  returned:2,  damaged:0, buyPrice:1800, sellPrice:2400, status:'active',  reorderPoint:5  },
    { id:2,  name:'Jean Slim M',       sku:'SKU-0018', category:'Vêtements Homme', brand:'H&M',    variants:6,  stock:2,   reserved:1,  delivery:3,  returned:1,  damaged:0, buyPrice:2200, sellPrice:3200, status:'low',     reorderPoint:5  },
    { id:3,  name:'T-shirt Basique XL',sku:'SKU-0091', category:'Vêtements Homme', brand:'Sans',   variants:5,  stock:56,  reserved:12, delivery:10, returned:3,  damaged:1, buyPrice:800,  sellPrice:1800, status:'active',  reorderPoint:10 },
    { id:4,  name:'Veste Zara XS',     sku:'SKU-0033', category:'Vêtements Femme', brand:'Zara',   variants:3,  stock:0,   reserved:0,  delivery:5,  returned:0,  damaged:0, buyPrice:3500, sellPrice:7900, status:'out',     reorderPoint:3  },
    { id:5,  name:'Sneakers 42',       sku:'SKU-0067', category:'Chaussures',      brand:'Nike',   variants:8,  stock:22,  reserved:4,  delivery:6,  returned:1,  damaged:0, buyPrice:4500, sellPrice:8500, status:'active',  reorderPoint:5  },
    { id:6,  name:'Sac à Main Noir',   sku:'SKU-0104', category:'Accessoires',     brand:'H&M',    variants:2,  stock:15,  reserved:3,  delivery:2,  returned:1,  damaged:0, buyPrice:1200, sellPrice:2900, status:'active',  reorderPoint:5  },
    { id:7,  name:'Robe Soirée L',     sku:'SKU-0055', category:'Vêtements Femme', brand:'Zara',   variants:3,  stock:8,   reserved:2,  delivery:1,  returned:2,  damaged:1, buyPrice:2800, sellPrice:5500, status:'active',  reorderPoint:3  },
    { id:8,  name:'Chemise Lin M',     sku:'SKU-0078', category:'Vêtements Homme', brand:'Lacoste',variants:4,  stock:0,   reserved:0,  delivery:0,  returned:0,  damaged:0, buyPrice:1800, sellPrice:3400, status:'out',     reorderPoint:3  },
    { id:9,  name:'Legging Sport S',   sku:'SKU-0112', category:'Sport',           brand:'Nike',   variants:5,  stock:44,  reserved:8,  delivery:12, returned:2,  damaged:0, buyPrice:900,  sellPrice:2200, status:'active',  reorderPoint:8  },
    { id:10, name:'Pull Cachemire M',  sku:'SKU-0029', category:'Vêtements Femme', brand:'Zara',   variants:6,  stock:3,   reserved:1,  delivery:0,  returned:0,  damaged:0, buyPrice:3200, sellPrice:6500, status:'low',     reorderPoint:5  },
    { id:11, name:'Short Bermuda L',   sku:'SKU-0143', category:'Vêtements Homme', brand:'H&M',    variants:4,  stock:27,  reserved:6,  delivery:4,  returned:1,  damaged:0, buyPrice:700,  sellPrice:1600, status:'active',  reorderPoint:5  },
    { id:12, name:'Sandales 38',       sku:'SKU-0088', category:'Chaussures',      brand:'Sans',   variants:7,  stock:18,  reserved:3,  delivery:5,  returned:3,  damaged:1, buyPrice:800,  sellPrice:2100, status:'active',  reorderPoint:5  },
  ],

  movements: [
    { ref:'MV-2401', date:'2024-01-22 14:32', product:'Robe Bohème Été',   sku:'SKU-0042', type:'sale',     before:41, qty:-3, after:38, warehouse:'Alger',  refDoc:'CMD-1058', operator:'Amira.S', note:'' },
    { ref:'MV-2400', date:'2024-01-22 13:58', product:'Jean Slim M',       sku:'SKU-0018', type:'return',   before:1,  qty:+1, after:2,  warehouse:'Alger',  refDoc:'CMD-1038', operator:'Amira.S', note:'Retour taille' },
    { ref:'MV-2399', date:'2024-01-22 11:20', product:'T-shirt Basique XL',sku:'SKU-0091', type:'purchase', before:6,  qty:+50,after:56, warehouse:'Alger',  refDoc:'BC-2024-087', operator:'Karim.B', note:'Réception BC' },
    { ref:'MV-2398', date:'2024-01-22 10:05', product:'Veste Zara XS',     sku:'SKU-0033', type:'adjust',   before:2,  qty:-2, after:0,  warehouse:'Alger',  refDoc:'ADJ-045',  operator:'Admin',   note:'Casse transport' },
    { ref:'MV-2397', date:'2024-01-22 09:40', product:'Sneakers 42',       sku:'SKU-0067', type:'transfer', before:12, qty:+10,after:22, warehouse:'Oran→Alger', refDoc:'TRF-012', operator:'Karim.B', note:'' },
    { ref:'MV-2396', date:'2024-01-21 17:15', product:'Sac à Main Noir',   sku:'SKU-0104', type:'sale',     before:18, qty:-3, after:15, warehouse:'Alger',  refDoc:'CMD-1055', operator:'Amira.S', note:'' },
    { ref:'MV-2395', date:'2024-01-21 15:30', product:'Robe Soirée L',     sku:'SKU-0055', type:'sale',     before:10, qty:-2, after:8,  warehouse:'Alger',  refDoc:'CMD-1054', operator:'Amira.S', note:'' },
    { ref:'MV-2394', date:'2024-01-21 12:00', product:'Legging Sport S',   sku:'SKU-0112', type:'purchase', before:28, qty:+16,after:44, warehouse:'Alger',  refDoc:'BC-2024-086', operator:'Karim.B', note:'Réception partielle' },
  ],

  orders: [
    { id:'CMD-1058', customer:'Fatima B.',  phone:'0550-123-456', wilaya:'Alger',       product:'Robe Bohème L × 2', amount:4800, carrier:'Yalidine',  stockStatus:'Réservé',   status:'pending',   date:'2024-01-22 14:32' },
    { id:'CMD-1059', customer:'Karim M.',   phone:'0770-987-654', wilaya:'Oran',        product:'Jean Slim M × 1',  amount:3200, carrier:'ZR Express', stockStatus:'Réservé',   status:'pending',   date:'2024-01-22 14:50' },
    { id:'CMD-1051', customer:'Amira K.',   phone:'0661-456-789', wilaya:'Constantine', product:'T-shirt XL × 3',   amount:5400, carrier:'Maystro',    stockStatus:'Réservé',   status:'confirmed', date:'2024-01-22 11:20' },
    { id:'CMD-1045', customer:'Nour S.',    phone:'0555-321-987', wilaya:'Annaba',      product:'Veste Zara XS × 1',amount:7900, carrier:'Ecotrack',   stockStatus:'Expédié',   status:'shipped',   date:'2024-01-22 09:00' },
    { id:'CMD-1042', customer:'Sonia L.',   phone:'0660-654-321', wilaya:'Alger',       product:'Sneakers 42 × 1',  amount:8500, carrier:'Yalidine',   stockStatus:'Débit ok',  status:'delivered', date:'2024-01-21' },
    { id:'CMD-1038', customer:'Hamid B.',   phone:'0770-111-222', wilaya:'Blida',       product:'Jean Slim L × 1',  amount:3200, carrier:'ZR Express', stockStatus:'Réintégré', status:'returned',  date:'2024-01-21' },
    { id:'CMD-1035', customer:'Leila M.',   phone:'0550-777-888', wilaya:'Tizi Ouzou',  product:'Robe Soirée L × 1',amount:5500, carrier:'Yalidine',   stockStatus:'Débit ok',  status:'delivered', date:'2024-01-20' },
    { id:'CMD-1030', customer:'Youcef K.',  phone:'0661-999-000', wilaya:'Sétif',       product:'Sac Main × 2',     amount:5800, carrier:'Maystro',    stockStatus:'Annulé',    status:'cancelled', date:'2024-01-20' },
  ],

  returns: [
    { ref:'RET-089', orderId:'CMD-1038', product:'Jean Slim L',     reason:'Mauvaise taille',   qty:1, condition:'Bon état',      action:'Retour stock',     carrier:'ZR Express', date:'2024-01-22', status:'Traité' },
    { ref:'RET-088', orderId:'CMD-1025', product:'Robe Soirée XS',  reason:'Défectueux',         qty:1, condition:'Endommagé',     action:'Stock endommagé',  carrier:'Yalidine',   date:'2024-01-21', status:'Traité' },
    { ref:'RET-087', orderId:'CMD-1018', product:'Sneakers 41',     reason:'Refus client',       qty:1, condition:'Bon état',      action:'Retour stock',     carrier:'Ecotrack',   date:'2024-01-20', status:'En attente' },
    { ref:'RET-086', orderId:'CMD-1005', product:'T-shirt M',       reason:'Retard livraison',   qty:2, condition:'Bon état',      action:'Retour stock',     carrier:'Maystro',    date:'2024-01-19', status:'En attente' },
    { ref:'RET-085', orderId:'CMD-0998', product:'Pull Cachemire L', reason:'Défectueux',        qty:1, condition:'Endommagé',     action:'Stock endommagé',  carrier:'Yalidine',   date:'2024-01-18', status:'Traité' },
  ],

  purchaseOrders: [
    { ref:'BC-2024-088', supplier:'Fournisseur A (Chine)', products:'Robe Bohème (×50), Robe Soirée (×30)', qty:80,  amount:288000, leadTime:'21 jours', created:'2024-01-15', expected:'2024-02-05', status:'En transit' },
    { ref:'BC-2024-087', supplier:'Fournisseur B (Turquie)', products:'T-shirt Basique (×100)',              qty:100, amount:80000,  leadTime:'14 jours', created:'2024-01-18', expected:'2024-02-01', status:'Livré' },
    { ref:'BC-2024-086', supplier:'Fournisseur C (Local)',   products:'Jean Slim (×40), Short (×60)',        qty:100, amount:156000, leadTime:'7 jours',  created:'2024-01-20', expected:'2024-01-27', status:'Confirmé' },
    { ref:'BC-2024-085', supplier:'Fournisseur A (Chine)',   products:'Sneakers (×30)',                      qty:30,  amount:135000, leadTime:'21 jours', created:'2024-01-10', expected:'2024-01-31', status:'En attente' },
    { ref:'BC-2024-084', supplier:'Fournisseur B (Turquie)', products:'Pull Cachemire (×20)',                qty:20,  amount:64000,  leadTime:'14 jours', created:'2024-01-12', expected:'2024-01-26', status:'Auto-réappro' },
  ],

  wilayas: [
    { name:'Alger',         code:'16', yalidine:550,  zr:500,  maystro:480,  returnRate:'6.2%',  orders:312 },
    { name:'Oran',          code:'31', yalidine:700,  zr:650,  maystro:600,  returnRate:'8.1%',  orders:187 },
    { name:'Constantine',   code:'25', yalidine:750,  zr:700,  maystro:680,  returnRate:'7.4%',  orders:143 },
    { name:'Annaba',        code:'23', yalidine:800,  zr:750,  maystro:720,  returnRate:'9.3%',  orders:98  },
    { name:'Blida',         code:'09', yalidine:600,  zr:550,  maystro:520,  returnRate:'7.8%',  orders:124 },
    { name:'Tizi Ouzou',    code:'15', yalidine:700,  zr:650,  maystro:620,  returnRate:'11.2%', orders:76  },
    { name:'Sétif',         code:'19', yalidine:750,  zr:700,  maystro:650,  returnRate:'10.5%', orders:65  },
    { name:'Bejaia',        code:'06', yalidine:700,  zr:680,  maystro:640,  returnRate:'9.8%',  orders:54  },
    { name:'Batna',         code:'05', yalidine:800,  zr:750,  maystro:700,  returnRate:'12.1%', orders:48  },
    { name:'Tlemcen',       code:'13', yalidine:850,  zr:800,  maystro:750,  returnRate:'8.9%',  orders:41  },
  ],

  auditLogs: [
    { datetime:'2024-01-22 14:32', user:'Amira.S',  role:'Order Manager', action:'Réservation stock',     module:'Stock',    entity:'SKU-0042',   before:'41',   after:'38 (+3 réservés)',  ip:'192.168.1.12' },
    { datetime:'2024-01-22 13:58', user:'Amira.S',  role:'Order Manager', action:'Retour stock',          module:'Retours',  entity:'CMD-1038',   before:'1',    after:'2',                 ip:'192.168.1.12' },
    { datetime:'2024-01-22 11:20', user:'Karim.B',  role:'Stock Manager', action:'Réception BC',          module:'Achats',   entity:'BC-2024-087',before:'6',    after:'56',                ip:'192.168.1.8'  },
    { datetime:'2024-01-22 10:05', user:'Admin',    role:'Admin',         action:'Ajustement stock',      module:'Stock',    entity:'SKU-0033',   before:'2',    after:'0 (casse)',          ip:'192.168.1.5'  },
    { datetime:'2024-01-22 09:40', user:'Karim.B',  role:'Stock Manager', action:'Transfert inter-entrepôt',module:'Stock', entity:'SKU-0067',   before:'E.Oran:12', after:'E.Alger:22',   ip:'192.168.1.8'  },
    { datetime:'2024-01-21 17:15', user:'Amira.S',  role:'Order Manager', action:'Expédition commande',   module:'Commandes',entity:'CMD-1055',   before:'stock 18','after:15 (débit)',     ip:'192.168.1.12' },
    { datetime:'2024-01-21 09:00', user:'Admin',    role:'Admin',         action:'Ajout produit',         module:'Produits', entity:'SKU-0143',   before:'-',    after:'Créé (27 unités)',   ip:'192.168.1.5'  },
  ],
};


// ═══════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function navigate(sectionId) {
  // Hide all sections
  $$('.section').forEach(s => s.classList.remove('active'));
  // Show target
  const target = $(`#section-${sectionId}`);
  if (target) target.classList.add('active');

  // Update nav items
  $$('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === sectionId);
  });

  // Update breadcrumb
  const activeNav = $(`.nav-item[data-section="${sectionId}"]`);
  const label = activeNav ? activeNav.querySelector('.nav-text')?.textContent || sectionId : sectionId;
  $('#breadcrumb').textContent = label;

  // Lazy-load section data
  loadSection(sectionId);
}

function loadSection(id) {
  switch(id) {
    case 'products':       renderProducts(); break;
    case 'inventory':      renderInventory(); break;
    case 'movements':      renderMovements(); break;
    case 'orders':         renderOrders(); break;
    case 'returns':        renderReturns(); break;
    case 'purchase-orders': renderPurchaseOrders(); break;
    case 'shipping':       renderWilayas(); break;
    case 'audit':          renderAuditLogs(); break;
  }
}

// ─── Sidebar Toggle ───
$('#sidebarToggle')?.addEventListener('click', () => {
  $('#sidebar').classList.toggle('collapsed');
  $('#sidebarToggle').textContent = $('#sidebar').classList.contains('collapsed') ? '▶' : '◀';
});

// ─── Nav items ───
$$('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const section = item.dataset.section;
    if (section) navigate(section);
  });
});

// ─── Alert links ───
$$('[data-section]').forEach(el => {
  if (el.tagName === 'A') {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.section);
    });
  }
});


// ═══════════════════════════════════
//  RENDERS — PRODUCTS
// ═══════════════════════════════════

function renderProducts() {
  const tbody = $('#productsBody');
  if (!tbody || tbody.children.length > 0) return;

  DB.products.forEach(p => {
    const margin = Math.round(((p.sellPrice - p.buyPrice) / p.sellPrice) * 100);
    const statusMap = {
      active: ['<span class="stock-badge stock-ok">Actif</span>'],
      low:    ['<span class="stock-badge stock-low">Stock Faible</span>'],
      out:    ['<span class="stock-badge stock-out">Rupture</span>'],
    };
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input type="checkbox"></td>
      <td><strong>${p.name}</strong></td>
      <td class="mono">${p.sku}</td>
      <td class="text-muted">${p.category}</td>
      <td class="text-muted">${p.brand}</td>
      <td class="text-muted">${p.variants}</td>
      <td><span class="stock-badge ${p.stock === 0 ? 'stock-out' : p.stock <= p.reorderPoint ? 'stock-low' : 'stock-ok'}">${p.stock}</span></td>
      <td class="mono text-muted">${p.reserved}</td>
      <td class="mono">${p.buyPrice.toLocaleString()} DA</td>
      <td class="mono text-green">${p.sellPrice.toLocaleString()} DA</td>
      <td>${statusMap[p.status] || p.status}</td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-sm btn-outline">Voir</button>
          <button class="btn btn-sm btn-outline">Éditer</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — INVENTORY
// ═══════════════════════════════════

function renderInventory() {
  const tbody = $('#inventoryBody');
  if (!tbody || tbody.children.length > 0) return;

  const warehouses = ['Entrepôt Alger', 'Entrepôt Oran'];
  const locations  = ['A1','A2','B1','B2','C1','C3','D2','D4','A3','B3','C2','A4'];

  DB.products.forEach((p, i) => {
    const total = p.stock + p.reserved + p.delivery + p.returned + p.damaged;
    const value = (p.stock * p.buyPrice).toLocaleString();
    let alertIcon = '';
    if (p.stock === 0) alertIcon = '<span style="color:var(--accent-red)">🔴 Rupture</span>';
    else if (p.stock <= p.reorderPoint) alertIcon = '<span style="color:var(--accent-orange)">🟡 Faible</span>';
    else alertIcon = '<span style="color:var(--accent-green)">✓</span>';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${p.name}</strong><br><span class="mono text-muted" style="font-size:10px">${p.sku}</span></td>
      <td class="text-muted">${warehouses[i % 2]}</td>
      <td class="mono text-muted">${locations[i % locations.length]}</td>
      <td><span class="stock-badge ${p.stock === 0 ? 'stock-out' : p.stock <= p.reorderPoint ? 'stock-low' : 'stock-ok'}">${p.stock}</span></td>
      <td class="mono text-orange">${p.reserved}</td>
      <td class="mono text-blue">${p.delivery}</td>
      <td class="mono" style="color:var(--accent-purple)">${p.returned}</td>
      <td class="mono text-red">${p.damaged}</td>
      <td class="mono"><strong>${total}</strong></td>
      <td class="mono text-green">${value} DA</td>
      <td>${alertIcon}</td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="openAdjustmentModal()">Ajuster</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — MOVEMENTS
// ═══════════════════════════════════

function renderMovements() {
  const tbody = $('#movementsBody');
  if (!tbody || tbody.children.length > 0) return;

  DB.movements.forEach(m => {
    const sign = m.qty > 0 ? '+' : '';
    const color = m.qty > 0 ? 'var(--accent-green)' : 'var(--accent-red)';
    const typeMap = {
      sale:     'type-sale',
      purchase: 'type-purchase',
      return:   'type-return',
      adjust:   'type-adjust',
      transfer: 'type-transfer',
    };
    const typeName = {
      sale: 'Vente', purchase: 'Achat', return: 'Retour',
      adjust: 'Ajust.', transfer: 'Transfert'
    };
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono text-muted">${m.ref}</td>
      <td class="mono text-muted">${m.date}</td>
      <td><strong>${m.product}</strong></td>
      <td class="mono">${m.sku}</td>
      <td><span class="badge-type ${typeMap[m.type]}">${typeName[m.type]}</span></td>
      <td class="mono">${m.before}</td>
      <td class="mono" style="color:${color};font-weight:700">${sign}${m.qty}</td>
      <td class="mono"><strong>${m.after}</strong></td>
      <td class="text-muted">${m.warehouse}</td>
      <td class="mono text-blue">${m.refDoc}</td>
      <td class="text-muted">${m.operator}</td>
      <td class="text-muted" style="max-width:120px;overflow:hidden;text-overflow:ellipsis">${m.note || '—'}</td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — ORDERS
// ═══════════════════════════════════

function renderOrders() {
  const tbody = $('#ordersBody');
  if (!tbody || tbody.children.length > 0) return;

  const statusMap = {
    pending:   { label:'En attente',  cls:'type-return' },
    confirmed: { label:'Confirmée',   cls:'type-transfer' },
    shipped:   { label:'Expédiée',    cls:'type-adjust' },
    delivered: { label:'Livrée',      cls:'type-purchase' },
    returned:  { label:'Retournée',   cls:'type-sale' },
    cancelled: { label:'Annulée',     cls:'type-sale' },
  };
  const stockStatusColor = {
    'Réservé':   'var(--accent-orange)',
    'Expédié':   'var(--accent-blue)',
    'Débit ok':  'var(--accent-green)',
    'Réintégré': 'var(--accent-purple)',
    'Annulé':    'var(--text-muted)',
  };

  DB.orders.forEach(o => {
    const st = statusMap[o.status] || { label: o.status, cls: 'type-return' };
    const sColor = stockStatusColor[o.stockStatus] || 'var(--text-muted)';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono text-blue"><strong>${o.id}</strong></td>
      <td>${o.customer}<br><span class="mono text-muted" style="font-size:10px">${o.phone}</span></td>
      <td class="text-muted">${o.wilaya}</td>
      <td style="max-width:160px">${o.product}</td>
      <td class="mono text-green"><strong>${o.amount.toLocaleString()} DA</strong></td>
      <td class="text-muted">${o.carrier}</td>
      <td style="color:${sColor};font-size:11px;font-weight:600">${o.stockStatus}</td>
      <td><span class="badge-type ${st.cls}">${st.label}</span></td>
      <td class="mono text-muted">${o.date}</td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-sm btn-outline">Détails</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — RETURNS
// ═══════════════════════════════════

function renderReturns() {
  const tbody = $('#returnsBody');
  if (!tbody || tbody.children.length > 0) return;

  DB.returns.forEach(r => {
    const reasonColor = {
      'Mauvaise taille': 'var(--accent-orange)',
      'Défectueux':      'var(--accent-red)',
      'Refus client':    'var(--text-secondary)',
      'Retard livraison':'var(--accent-blue)',
    };
    const condColor = r.condition === 'Endommagé' ? 'var(--accent-red)' : 'var(--accent-green)';
    const statusCls = r.status === 'Traité' ? 'type-purchase' : 'type-return';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono text-blue">${r.ref}</td>
      <td class="mono">${r.orderId}</td>
      <td><strong>${r.product}</strong></td>
      <td style="color:${reasonColor[r.reason] || 'inherit'}">${r.reason}</td>
      <td class="mono text-muted">${r.qty}</td>
      <td style="color:${condColor}">${r.condition}</td>
      <td style="font-size:11px;color:var(--accent-purple)">${r.action}</td>
      <td class="text-muted">${r.carrier}</td>
      <td class="mono text-muted">${r.date}</td>
      <td><span class="badge-type ${statusCls}">${r.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — PURCHASE ORDERS
// ═══════════════════════════════════

function renderPurchaseOrders() {
  const tbody = $('#purchaseBody');
  if (!tbody || tbody.children.length > 0) return;

  const statusCls = {
    'En transit':   'type-transfer',
    'Livré':        'type-purchase',
    'Confirmé':     'type-adjust',
    'En attente':   'type-return',
    'Auto-réappro': 'type-sale',
  };

  DB.purchaseOrders.forEach(po => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono text-blue"><strong>${po.ref}</strong></td>
      <td>${po.supplier}</td>
      <td style="max-width:180px;font-size:11px;color:var(--text-secondary)">${po.products}</td>
      <td class="mono">${po.qty}</td>
      <td class="mono text-green"><strong>${po.amount.toLocaleString()} DA</strong></td>
      <td class="text-muted">${po.leadTime}</td>
      <td class="mono text-muted">${po.created}</td>
      <td class="mono text-muted">${po.expected}</td>
      <td><span class="badge-type ${statusCls[po.status] || 'type-return'}">${po.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline">Voir</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — WILAYAS
// ═══════════════════════════════════

function renderWilayas() {
  const tbody = $('#wilayaBody');
  if (!tbody || tbody.children.length > 0) return;

  DB.wilayas.forEach(w => {
    const rateVal = parseFloat(w.returnRate);
    const rateColor = rateVal > 10 ? 'var(--accent-red)' : rateVal > 8 ? 'var(--accent-orange)' : 'var(--accent-green)';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${w.name}</strong></td>
      <td class="mono text-muted">${w.code}</td>
      <td class="mono">${w.yalidine.toLocaleString()} DA</td>
      <td class="mono">${w.zr.toLocaleString()} DA</td>
      <td class="mono">${w.maystro.toLocaleString()} DA</td>
      <td class="mono" style="color:${rateColor};font-weight:700">${w.returnRate}</td>
      <td class="mono text-muted">${w.orders}</td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  RENDERS — AUDIT LOGS
// ═══════════════════════════════════

function renderAuditLogs() {
  const tbody = $('#auditBody');
  if (!tbody || tbody.children.length > 0) return;

  DB.auditLogs.forEach(log => {
    const roleColors = {
      'Admin': 'var(--accent-red)',
      'Order Manager': 'var(--accent-blue)',
      'Stock Manager': 'var(--accent-green)',
    };
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono text-muted">${log.datetime}</td>
      <td><strong>${log.user}</strong></td>
      <td style="color:${roleColors[log.role] || 'inherit'};font-size:11px">${log.role}</td>
      <td>${log.action}</td>
      <td><span class="badge-type type-transfer" style="font-size:9px">${log.module}</span></td>
      <td class="mono">${log.entity}</td>
      <td class="text-muted" style="font-size:11px">${log.before}</td>
      <td class="text-muted" style="font-size:11px">${log.after}</td>
      <td class="mono text-muted">${log.ip}</td>
    `;
    tbody.appendChild(tr);
  });
}


// ═══════════════════════════════════
//  KPI COUNTER ANIMATION
// ═══════════════════════════════════

function animateCounters() {
  $$('.kpi-value[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = target * eased;
      if (isFloat) {
        el.textContent = current.toFixed(1) + suffix;
      } else {
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      }
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}


// ═══════════════════════════════════
//  MODALS
// ═══════════════════════════════════

function openModal(id) {
  const modal = $(`#${id}`);
  if (modal) modal.classList.add('open');
}
function closeModal(id) {
  const modal = $(`#${id}`);
  if (modal) modal.classList.remove('open');
}
function openAdjustmentModal() { openModal('modalAdjustment'); }

$('#openAddProduct')?.addEventListener('click', () => openModal('modalAddProduct'));
$('#openAdjustment')?.addEventListener('click', () => openAdjustmentModal());

// Close via data-close attr
$$('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

// Close on overlay click
$$('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// Modal tabs
$$('.mtab').forEach(tab => {
  tab.addEventListener('click', () => {
    const tabGroup = tab.closest('.modal-tab-nav');
    const tabsContent = tab.closest('.modal-tabs') || tab.closest('.modal-body.modal-tabs');

    tabGroup.querySelectorAll('.mtab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const targetId = `tab-${tab.dataset.tab}`;
    const body = tab.closest('.modal').querySelector('.modal-body');
    body.querySelectorAll('.modal-tab-content').forEach(tc => tc.classList.remove('active'));
    const target = body.querySelector(`#${targetId}`);
    if (target) target.classList.add('active');
  });
});


// ═══════════════════════════════════
//  FILTER TABS
// ═══════════════════════════════════

$$('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.closest('.filter-tabs').querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});


// ═══════════════════════════════════
//  VIEW TOGGLE (Table / Grid)
// ═══════════════════════════════════

$$('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.view-toggle').querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    toast(`Vue ${btn.dataset.view === 'grid' ? 'grille' : 'tableau'} activée`, 'info');
  });
});


// ═══════════════════════════════════
//  NOTIFICATIONS PANEL
// ═══════════════════════════════════

$('#notifBtn')?.addEventListener('click', () => {
  $('#notifPanel').classList.toggle('open');
});
$('#closeNotif')?.addEventListener('click', () => {
  $('#notifPanel').classList.remove('open');
});

// Close notif on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('#notifPanel') && !e.target.closest('#notifBtn')) {
    $('#notifPanel')?.classList.remove('open');
  }
});


// ═══════════════════════════════════
//  ALERTS BANNER
// ═══════════════════════════════════

$('#alertsClose')?.addEventListener('click', () => {
  const banner = $('#alertsBanner');
  banner.style.opacity = '0';
  banner.style.transform = 'translateY(-10px)';
  banner.style.transition = 'all 0.3s';
  setTimeout(() => banner.style.display = 'none', 300);
});


// ═══════════════════════════════════
//  GLOBAL SEARCH
// ═══════════════════════════════════

const globalSearch = $('#globalSearch');
let searchTimeout;
globalSearch?.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  const query = e.target.value.trim().toLowerCase();
  if (!query) return;

  searchTimeout = setTimeout(() => {
    // Search in products
    const found = DB.products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query)
    );
    if (found.length > 0) {
      toast(`${found.length} produit(s) trouvé(s) pour "${query}"`, 'success');
      navigate('products');
    } else {
      // Check orders
      const foundOrder = DB.orders.find(o =>
        o.id.toLowerCase().includes(query) ||
        o.customer.toLowerCase().includes(query)
      );
      if (foundOrder) {
        toast(`Commande trouvée: ${foundOrder.id}`, 'success');
        navigate('orders');
      } else {
        toast(`Aucun résultat pour "${query}"`, 'warning');
      }
    }
  }, 400);
});


// ═══════════════════════════════════
//  REPORTS ENGINE
// ═══════════════════════════════════

const reportData = {
  'stock-value': {
    title: '💰 Valorisation du Stock (CUMP)',
    render: () => {
      let rows = DB.products.map(p => {
        const val = p.stock * p.buyPrice;
        return `<tr>
          <td><strong>${p.name}</strong></td>
          <td class="mono">${p.sku}</td>
          <td class="mono">${p.stock}</td>
          <td class="mono">${p.buyPrice.toLocaleString()} DA</td>
          <td class="mono text-green"><strong>${val.toLocaleString()} DA</strong></td>
        </tr>`;
      }).join('');
      const total = DB.products.reduce((s,p) => s + p.stock*p.buyPrice, 0);
      return `<table class="data-table"><thead><tr><th>Produit</th><th>SKU</th><th>Stock</th><th>P.U. Achat</th><th>Valeur</th></tr></thead>
        <tbody>${rows}
        <tr style="background:var(--bg-hover)"><td colspan="4"><strong>TOTAL</strong></td><td class="mono text-green"><strong>${total.toLocaleString()} DA</strong></td></tr>
        </tbody></table>`;
    }
  },
  'movements': {
    title: '⇄ Mouvements de Stock — 7 Derniers Jours',
    render: () => {
      const summary = { sale: 0, purchase: 0, return: 0, adjust: 0, transfer: 0 };
      DB.movements.forEach(m => summary[m.type] = (summary[m.type]||0) + Math.abs(m.qty));
      return `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:16px">
        ${Object.entries(summary).map(([k,v]) => `<div class="stock-card"><div class="stock-card-body"><span class="stock-card-value">${v}</span><span class="stock-card-label">${k}</span></div></div>`).join('')}
      </div>
      <p style="color:var(--text-secondary);font-size:12px">Tableau détaillé disponible dans la section Mouvements ↗</p>`;
    }
  },
  'dead-stock': {
    title: '💀 Stock Mort — Sans Vente depuis +60 jours',
    render: () => {
      const deadProds = DB.products.filter((_,i) => i > 6);
      let rows = deadProds.map(p => `<tr>
        <td><strong>${p.name}</strong></td>
        <td class="mono">${p.sku}</td>
        <td class="mono text-red">${p.stock}</td>
        <td class="mono">${(p.stock * p.buyPrice).toLocaleString()} DA</td>
        <td class="mono text-orange">75 jours</td>
        <td><button class="btn btn-sm" style="background:rgba(239,68,68,0.15);color:var(--accent-red)">Liquider</button></td>
      </tr>`).join('');
      return `<table class="data-table"><thead><tr><th>Produit</th><th>SKU</th><th>Stock</th><th>Valeur Immobilisée</th><th>Âge</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table>`;
    }
  },
  'forecast': {
    title: '🔮 Prévision de Stock — 30 Prochains Jours',
    render: () => {
      let rows = DB.products.slice(0,6).map(p => {
        const dailySales = Math.random() * 2 + 0.5;
        const daysLeft = Math.round(p.stock / dailySales);
        const color = daysLeft < 7 ? 'var(--accent-red)' : daysLeft < 14 ? 'var(--accent-orange)' : 'var(--accent-green)';
        return `<tr>
          <td><strong>${p.name}</strong></td>
          <td class="mono">${p.stock}</td>
          <td class="mono">${dailySales.toFixed(1)}</td>
          <td class="mono" style="color:${color};font-weight:700">${daysLeft}j</td>
          <td class="mono">${p.reorderPoint}</td>
          <td style="color:${daysLeft < p.reorderPoint/dailySales ? 'var(--accent-red)' : 'var(--accent-green)';}">${daysLeft < 10 ? '⚡ Réappro urgent' : '✓ OK'}</td>
        </tr>`;
      }).join('');
      return `<table class="data-table"><thead><tr><th>Produit</th><th>Stock</th><th>Vente/Jour</th><th>Jours Restants</th><th>Pt Réappro</th><th>Alerte</th></tr></thead><tbody>${rows}</tbody></table>`;
    }
  }
};

$$('.report-card').forEach(card => {
  card.addEventListener('click', () => {
    const type = card.dataset.report;
    const preview = $('#reportPreview');
    const titleEl = $('#reportTitle');
    const contentEl = $('#reportContent');
    const exportBtn = $('#exportReport');

    if (reportData[type]) {
      titleEl.textContent = reportData[type].title;
      contentEl.innerHTML = reportData[type].render();
      exportBtn.style.display = 'inline-flex';
    } else {
      titleEl.textContent = card.querySelector('h3').textContent;
      contentEl.innerHTML = `<p style="color:var(--text-secondary);padding:20px 0">Rapport en cours de génération...</p>
        <div class="stock-summary" style="grid-template-columns:repeat(3,1fr)">
          <div class="stock-card"><div class="stock-card-body"><span class="stock-card-value">—</span><span class="stock-card-label">Données disponibles</span></div></div>
        </div>`;
      exportBtn.style.display = 'none';
    }
    preview.scrollIntoView({ behavior: 'smooth' });
  });
});

$('#exportReport')?.addEventListener('click', () => {
  toast('Rapport exporté en Excel', 'success');
});


// ═══════════════════════════════════
//  TOAST SYSTEM
// ═══════════════════════════════════

function toast(message, type = 'success') {
  const container = $('#toastContainer');
  if (!container) return;
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(20px)';
    el.style.transition = 'all 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 3500);
}


// ═══════════════════════════════════
//  STOCK MOVEMENT LOGIC
//  Core: Order → Stock flow
// ═══════════════════════════════════

const StockEngine = {
  // When order is created: reserve stock
  reserveStock(productId, qty) {
    const p = DB.products.find(x => x.id === productId);
    if (!p) return { ok: false, reason: 'Produit introuvable' };
    if (p.stock < qty) return { ok: false, reason: `Stock insuffisant (${p.stock} dispo, ${qty} demandés)` };
    p.stock    -= qty;
    p.reserved += qty;
    this.logMovement(p, 'reserve', qty);
    return { ok: true };
  },

  // When order is shipped: move from reserved to delivery
  shipOrder(productId, qty) {
    const p = DB.products.find(x => x.id === productId);
    if (!p) return { ok: false };
    p.reserved -= qty;
    p.delivery += qty;
    this.logMovement(p, 'ship', qty);
    return { ok: true };
  },

  // When order is delivered: debit from delivery
  confirmDelivery(productId, qty) {
    const p = DB.products.find(x => x.id === productId);
    if (!p) return { ok: false };
    p.delivery -= qty;
    this.logMovement(p, 'sale', qty);
    return { ok: true };
  },

  // When order is returned: reintegrate to stock or damaged
  processReturn(productId, qty, condition = 'good') {
    const p = DB.products.find(x => x.id === productId);
    if (!p) return { ok: false };
    p.delivery -= Math.min(qty, p.delivery);
    p.returned += qty;
    if (condition === 'good') {
      p.returned -= qty;
      p.stock    += qty;
    } else {
      p.returned -= qty;
      p.damaged  += qty;
    }
    this.logMovement(p, 'return', qty);
    return { ok: true };
  },

  // Manual adjustment
  adjustStock(productId, qty, reason) {
    const p = DB.products.find(x => x.id === productId);
    if (!p) return { ok: false };
    p.stock += qty;
    if (p.stock < 0) p.stock = 0;
    this.logMovement(p, 'adjust', qty, reason);
    return { ok: true };
  },

  logMovement(product, type, qty, note = '') {
    const last = DB.movements[0];
    const newRef = `MV-${parseInt(last?.ref?.split('-')[1] || 2400) + 1}`;
    DB.movements.unshift({
      ref: newRef,
      date: new Date().toLocaleString('fr-FR').replace(',',''),
      product: product.name,
      sku: product.sku,
      type,
      before: product.stock + (type === 'sale' ? qty : -qty),
      qty: (type === 'sale' || type === 'adjust' && qty < 0) ? -Math.abs(qty) : Math.abs(qty),
      after: product.stock,
      warehouse: 'Entrepôt Alger',
      refDoc: `AUTO-${Date.now()}`,
      operator: 'Système',
      note,
    });
  }
};


// ═══════════════════════════════════
//  LOW STOCK AUTO-ALERTS
// ═══════════════════════════════════

function checkStockAlerts() {
  const critical = DB.products.filter(p => p.stock === 0);
  const low = DB.products.filter(p => p.stock > 0 && p.stock <= p.reorderPoint);

  if (critical.length > 0) {
    // Update badge
    const badge = $('#badge-inventory');
    if (badge) badge.textContent = low.length + critical.length;
  }

  // Auto-reorder detection
  DB.products.forEach(p => {
    if (p.stock <= p.reorderPoint && p.stock > 0) {
      console.log(`[AUTO-REORDER] ${p.sku} — ${p.name}: ${p.stock} unités (point: ${p.reorderPoint})`);
    }
  });
}


// ═══════════════════════════════════
//  SIDEBAR MOBILE TOGGLE
// ═══════════════════════════════════

$('#mobileSidebarToggle')?.addEventListener('click', () => {
  $('#sidebar').classList.toggle('collapsed');
});


// ═══════════════════════════════════
//  DATABASE SCHEMA REFERENCE
//  (Printed to console for dev reference)
// ═══════════════════════════════════

const SCHEMA = `
/* ════════════════════════════════════════════════
   DATABASE SCHEMA — StockPro ERP (Multi-Boutique)
   MariaDB / MySQL — SaaS Multi-tenant
════════════════════════════════════════════════ */

-- MULTI-TENANCY
shops (id, name, owner_id, plan, created_at, settings_json)

-- CATALOGUE
products (id, shop_id, name, slug, sku, barcode, category_id, brand_id,
          description, status, images_json, created_at)

product_variants (id, product_id, sku, attributes_json,
                  buy_price, sell_price, weight, images_json)

categories (id, shop_id, parent_id, name, slug)
brands     (id, shop_id, name, logo_url)

-- INVENTORY
warehouses  (id, shop_id, name, address, wilaya_code)
locations   (id, warehouse_id, code, zone, row, level)  -- A1, B2...

stock_items (id, variant_id, warehouse_id, location_id,
             qty_available, qty_reserved, qty_in_delivery,
             qty_returned, qty_damaged,
             reorder_point, valuation_method,
             last_counted_at)

stock_movements (id, shop_id, variant_id, warehouse_id,
                 type ENUM(purchase,sale,return,adjustment,transfer),
                 qty_before, qty_change, qty_after,
                 ref_document, operator_id, note, created_at)

lot_tracking    (id, variant_id, lot_number, expiry_date, qty)
serial_numbers  (id, variant_id, serial, status, order_id)

-- ORDERS
orders (id, shop_id, customer_name, customer_phone, wilaya_id,
        address, total_amount, shipping_cost, carrier_id,
        status ENUM(pending,confirmed,shipped,delivered,returned,cancelled),
        stock_status, confirmed_by, created_at)

order_items (id, order_id, variant_id, qty, unit_price, reserved_at)

-- RETURNS
returns (id, shop_id, order_id, reason_id, qty, condition,
         stock_action ENUM(restock,damaged,discard),
         carrier_id, status, processed_by, created_at)

return_reasons (id, name)  -- Refus, Taille, Défectueux, Retard...

-- PURCHASING
suppliers        (id, shop_id, name, country, contact, lead_time_days)
purchase_orders  (id, shop_id, supplier_id, status, total, created_by, created_at)
purchase_items   (id, po_id, variant_id, qty, unit_price, received_qty)

-- SHIPPING
carriers       (id, name, api_endpoint, api_key)
shipping_zones (id, carrier_id, wilaya_id, price, estimated_days)
shipments      (id, order_id, carrier_id, tracking_number,
                status, shipped_at, delivered_at)

-- PACKAGING
packaging_items  (id, shop_id, name, type, qty_in_stock, cost_per_unit)
order_packaging  (id, order_id, packaging_item_id, qty)

-- USERS & PERMISSIONS
users       (id, shop_id, username, email, role, permissions_json,
             is_active, last_login)
audit_logs  (id, shop_id, user_id, action, module, entity_type,
             entity_id, before_json, after_json, ip, created_at)
`;

console.log(SCHEMA);


// ═══════════════════════════════════
//  INIT
// ═══════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Boot dashboard
  navigate('dashboard');
  animateCounters();
  checkStockAlerts();

  // Welcome toast
  setTimeout(() => {
    toast('StockPro ERP chargé — Boutique A connectée', 'success');
  }, 800);

  // Simulate real-time stock update every 30s
  setInterval(() => {
    const randomProduct = DB.products[Math.floor(Math.random() * DB.products.length)];
    if (randomProduct.stock > 0) {
      randomProduct.stock -= 1;
      if (randomProduct.stock <= randomProduct.reorderPoint) {
        toast(`⚠️ Stock faible: ${randomProduct.name} (${randomProduct.stock} unités)`, 'warning');
      }
    }
    checkStockAlerts();
  }, 30000);
});
