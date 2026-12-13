(() => {
  'use strict';

  const STORAGE_KEY = 'policypro_indian_insurance_v1';
  const THEME_KEY = 'policypro_theme_v1';

  /* ------------------------------------------------------------------------
     1. Seed Data (Realistic Indian Insurance Portfolio)
     ------------------------------------------------------------------------ */
  function createSeedData() {
    return {
      users: [
        { id: 'USR-1', name: 'Vikram Mehta', email: 'admin@policypro.in', password: 'password123', role: 'Admin' },
        { id: 'USR-2', name: 'Ananya Iyer', email: 'manager@policypro.in', password: 'password123', role: 'Manager' },
        { id: 'USR-3', name: 'Rohan Kulkarni', email: 'agent@policypro.in', password: 'password123', role: 'Agent' }
      ],
      currentUser: { id: 'USR-1', name: 'Vikram Mehta', email: 'admin@policypro.in', role: 'Admin' },
      policyHolders: [
        {
          id: 'PH-1001',
          name: 'Aarav Sharma',
          email: 'aarav.sharma@gmail.com',
          phone: '+91 98112 45670',
          address: 'B-42, Indiranagar, Bengaluru, Karnataka 560038',
          dob: '1988-04-14',
          gender: 'Male',
          nominee: 'Meera Sharma',
          nominee_relation: 'Spouse',
          occupation: 'Principal Software Architect',
          income: 2800000,
          created_at: '2025-01-12'
        },
        {
          id: 'PH-1002',
          name: 'Priya Deshmukh',
          email: 'priya.deshmukh@outlook.com',
          phone: '+91 98204 77812',
          address: '1402, Sea Breeze Towers, Worli, Mumbai, Maharashtra 400018',
          dob: '1991-09-22',
          gender: 'Female',
          nominee: 'Siddharth Deshmukh',
          nominee_relation: 'Spouse',
          occupation: 'Investment Banker',
          income: 3600000,
          created_at: '2025-02-05'
        },
        {
          id: 'PH-1003',
          name: 'Rajeshwari Nair',
          email: 'rajeshwari.nair@yahoo.in',
          phone: '+91 94441 33908',
          address: '18, Boat Club Road, Adyar, Chennai, Tamil Nadu 600028',
          dob: '1979-11-03',
          gender: 'Female',
          nominee: 'Karthik Nair',
          nominee_relation: 'Son',
          occupation: 'Chartered Accountant',
          income: 2150000,
          created_at: '2025-03-18'
        },
        {
          id: 'PH-1004',
          name: 'Arjun Malhotra',
          email: 'arjun.malhotra@gmail.com',
          phone: '+91 98109 62145',
          address: 'K-19, Rajouri Garden, New Delhi 110027',
          dob: '1985-07-19',
          gender: 'Male',
          nominee: 'Kavita Malhotra',
          nominee_relation: 'Mother',
          occupation: 'Textile Exporter',
          income: 1900000,
          created_at: '2025-04-21'
        },
        {
          id: 'PH-1005',
          name: 'Sneha Patel',
          email: 'sneha.patel@gmail.com',
          phone: '+91 98980 51234',
          address: '7, Satellite Park, Prahlad Nagar, Ahmedabad, Gujarat 380015',
          dob: '1993-02-28',
          gender: 'Female',
          nominee: 'Devansh Patel',
          nominee_relation: 'Spouse',
          occupation: 'Pediatrician',
          income: 2400000,
          created_at: '2025-06-10'
        },
        {
          id: 'PH-1006',
          name: 'Siddharth Verma',
          email: 'siddharth.verma@rediffmail.com',
          phone: '+91 97170 88421',
          address: 'C-118, Kavi Nagar, Ghaziabad, Uttar Pradesh 201002',
          dob: '1982-12-09',
          gender: 'Male',
          nominee: 'Anjali Verma',
          nominee_relation: 'Spouse',
          occupation: 'Civil Engineer',
          income: 1550000,
          created_at: '2025-08-14'
        },
        {
          id: 'PH-1007',
          name: 'Deepak Joshi',
          email: 'deepak.joshi@gmail.com',
          phone: '+91 98230 19482',
          address: '45, Koregaon Park, Pune, Maharashtra 411001',
          dob: '1975-06-30',
          gender: 'Male',
          nominee: 'Rutuja Joshi',
          nominee_relation: 'Daughter',
          occupation: 'Senior Professor',
          income: 1680000,
          created_at: '2025-09-27'
        },
        {
          id: 'PH-1008',
          name: 'Neha Reddy',
          email: 'neha.reddy@gmail.com',
          phone: '+91 99490 77310',
          address: 'Plot 88, Jubilee Hills, Hyderabad, Telangana 500033',
          dob: '1990-01-17',
          gender: 'Female',
          nominee: 'Vikramaditya Reddy',
          nominee_relation: 'Spouse',
          occupation: 'Product Director',
          income: 3200000,
          created_at: '2025-11-02'
        }
      ],
      policies: [
        {
          id: 'POL-5001',
          policy_no: 'PP-TRM-88412',
          holder_id: 'PH-1001',
          policy_type: 'Term Insurance',
          premium_amount: 24500,
          term: 25,
          sum_assured: 15000000,
          start_date: '2025-01-15',
          end_date: '2050-01-15',
          payment_frequency: 'Yearly',
          status: 'Active',
          document_name: 'Aarav_TermShield_Bond.pdf'
        },
        {
          id: 'POL-5002',
          policy_no: 'PP-HLT-88419',
          holder_id: 'PH-1001',
          policy_type: 'Health Insurance',
          premium_amount: 18500,
          term: 5,
          sum_assured: 1500000,
          start_date: '2025-02-01',
          end_date: '2030-02-01',
          payment_frequency: 'Yearly',
          status: 'Renewal Due',
          document_name: 'Aarav_FamilyFloater.pdf'
        },
        {
          id: 'POL-5003',
          policy_no: 'PP-END-88435',
          holder_id: 'PH-1002',
          policy_type: 'Endowment Plan',
          premium_amount: 42000,
          term: 15,
          sum_assured: 2500000,
          start_date: '2025-02-10',
          end_date: '2040-02-10',
          payment_frequency: 'Half-Yearly',
          status: 'Active',
          document_name: 'Priya_Endowment_Doc.pdf'
        },
        {
          id: 'POL-5004',
          policy_no: 'PP-PEN-88450',
          holder_id: 'PH-1003',
          policy_type: 'Pension Plan',
          premium_amount: 65000,
          term: 20,
          sum_assured: 5000000,
          start_date: '2025-03-20',
          end_date: '2045-03-20',
          payment_frequency: 'Yearly',
          status: 'Renewal Due',
          document_name: 'Rajeshwari_RetirePlus.pdf'
        },
        {
          id: 'POL-5005',
          policy_no: 'PP-MBK-88472',
          holder_id: 'PH-1004',
          policy_type: 'Money Back Plan',
          premium_amount: 16200,
          term: 12,
          sum_assured: 1200000,
          start_date: '2025-04-25',
          end_date: '2037-04-25',
          payment_frequency: 'Quarterly',
          status: 'Lapsed',
          document_name: 'Arjun_MoneyBack.pdf'
        },
        {
          id: 'POL-5006',
          policy_no: 'PP-CHD-88491',
          holder_id: 'PH-1005',
          policy_type: 'Child Plan',
          premium_amount: 34000,
          term: 18,
          sum_assured: 3000000,
          start_date: '2025-06-15',
          end_date: '2043-06-15',
          payment_frequency: 'Yearly',
          status: 'Active',
          document_name: 'Sneha_ChildFuture.pdf'
        },
        {
          id: 'POL-5007',
          policy_no: 'PP-HLT-88510',
          holder_id: 'PH-1006',
          policy_type: 'Health Insurance',
          premium_amount: 14800,
          term: 3,
          sum_assured: 1000000,
          start_date: '2025-08-18',
          end_date: '2028-08-18',
          payment_frequency: 'Yearly',
          status: 'Renewal Due',
          document_name: 'Siddharth_HealthCare.pdf'
        },
        {
          id: 'POL-5008',
          policy_no: 'PP-END-88524',
          holder_id: 'PH-1007',
          policy_type: 'Endowment Plan',
          premium_amount: 55000,
          term: 10,
          sum_assured: 2000000,
          start_date: '2016-10-01',
          end_date: '2026-10-01',
          payment_frequency: 'Yearly',
          status: 'Matured',
          document_name: 'Deepak_Endowment_Matured.pdf'
        },
        {
          id: 'POL-5009',
          policy_no: 'PP-TRM-88540',
          holder_id: 'PH-1008',
          policy_type: 'Term Insurance',
          premium_amount: 29500,
          term: 30,
          sum_assured: 20000000,
          start_date: '2025-11-05',
          end_date: '2055-11-05',
          payment_frequency: 'Yearly',
          status: 'Active',
          document_name: 'Neha_TermProtect.pdf'
        }
      ],
      premiums: [
        { id: 'PAY-1', policy_id: 'POL-5001', holder_id: 'PH-1001', payment_date: '2026-07-15', amount: 24500, payment_method: 'UPI', receipt_no: 'RCP-4101', status: 'Paid' },
        { id: 'PAY-2', policy_id: 'POL-5003', holder_id: 'PH-1002', payment_date: '2026-08-10', amount: 42000, payment_method: 'Net Banking', receipt_no: 'RCP-4102', status: 'Paid' },
        { id: 'PAY-3', policy_id: 'POL-5006', holder_id: 'PH-1005', payment_date: '2026-09-15', amount: 34000, payment_method: 'Card', receipt_no: 'RCP-4103', status: 'Paid' },
        { id: 'PAY-4', policy_id: 'POL-5009', holder_id: 'PH-1008', payment_date: '2026-11-05', amount: 29500, payment_method: 'UPI', receipt_no: 'RCP-4104', status: 'Paid' },
        { id: 'PAY-5', policy_id: 'POL-5004', holder_id: 'PH-1003', payment_date: '2026-10-20', amount: 65000, payment_method: 'Net Banking', receipt_no: 'RCP-4105', status: 'Paid' },
        { id: 'PAY-6', policy_id: 'POL-5008', holder_id: 'PH-1007', payment_date: '2026-12-01', amount: 55000, payment_method: 'Cash', receipt_no: 'RCP-4106', status: 'Paid' }
      ],
      renewals: [
        { id: 'REN-1', policy_id: 'POL-5002', holder_id: 'PH-1001', renewal_date: '2026-12-20', premium_due: 18500, status: 'Renewal Due', reminder_sent: false },
        { id: 'REN-2', policy_id: 'POL-5004', holder_id: 'PH-1003', renewal_date: '2026-12-22', premium_due: 65000, status: 'Renewal Due', reminder_sent: true },
        { id: 'REN-3', policy_id: 'POL-5007', holder_id: 'PH-1006', renewal_date: '2026-12-18', premium_due: 14800, status: 'Renewal Due', reminder_sent: false },
        { id: 'REN-4', policy_id: 'POL-5005', holder_id: 'PH-1004', renewal_date: '2026-11-25', premium_due: 16200, status: 'Lapsed', reminder_sent: true }
      ],
      claims: [
        {
          id: 'CLM-1',
          claim_no: 'CLM-2026-091',
          policy_id: 'POL-5002',
          holder_id: 'PH-1001',
          claim_date: '2026-11-18',
          amount: 145000,
          status: 'Under Review',
          description: 'Cashless hospitalization reimbursement for dengue & viral fever at Manipal Hospital, Bengaluru.',
          document_name: 'Manipal_Discharge_Summary.pdf'
        },
        {
          id: 'CLM-2',
          claim_no: 'CLM-2026-104',
          policy_id: 'POL-5007',
          holder_id: 'PH-1006',
          claim_date: '2026-12-02',
          amount: 82000,
          status: 'Submitted',
          description: 'Day-care orthopedic surgery and diagnostic scans at Yashoda Hospital, Ghaziabad.',
          document_name: 'Yashoda_Hospital_Bills.pdf'
        },
        {
          id: 'CLM-3',
          claim_no: 'CLM-2026-076',
          policy_id: 'POL-5008',
          holder_id: 'PH-1007',
          claim_date: '2026-10-05',
          amount: 2000000,
          status: 'Approved',
          description: '10-Year Endowment maturity payout settlement.',
          document_name: 'Maturity_Discharge_Form.pdf'
        }
      ],
      communications: [
        {
          id: 'COM-1',
          holder_id: 'PH-1003',
          channel: 'Email',
          subject: 'Upcoming Renewal Notice – PP-PEN-88450',
          message: 'Dear Rajeshwari Nair, your Pension Plan premium of ₹65,000 is due on 2026-12-22.',
          sent_date: '2026-12-10 10:15'
        },
        {
          id: 'COM-2',
          holder_id: 'PH-1004',
          channel: 'SMS',
          subject: 'Policy Lapsed Grace Period Alert',
          message: 'Dear Arjun Malhotra, please renew PP-MBK-88472 (₹16,200) to restore benefits.',
          sent_date: '2026-12-08 16:40'
        },
        {
          id: 'COM-3',
          holder_id: 'PH-1001',
          channel: 'WhatsApp',
          subject: 'Claim CLM-2026-091 Status Update',
          message: 'Your health insurance claim is currently Under Review with our medical desk.',
          sent_date: '2026-12-11 14:20'
        }
      ]
    };
  }

  /* ------------------------------------------------------------------------
     2. Persistence Layer (Safe localStorage)
     ------------------------------------------------------------------------ */
  let state = loadState();
  let activeModule = 'dashboard';
  let activePortfolioHolderId = null;
  let activeReportTab = 'holders';
  let currentReceiptId = null;
  let charts = { policyType: null, collectionsClaims: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.policyHolders) && Array.isArray(parsed.policies)) {
          return parsed;
        }
      }
    } catch (err) {
      // Fallback to seed data if storage is blocked or corrupted
    }
    const seed = createSeedData();
    saveState(seed);
    return seed;
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      // Ignore quota/sandbox errors gracefully
    }
  }

  /* ------------------------------------------------------------------------
     3. Formatting & Utility Helpers
     ------------------------------------------------------------------------ */
  function formatINR(num) {
    const val = Number(num) || 0;
    return '₹' + val.toLocaleString('en-IN');
  }

  function todayISO() {
    return new Date().toISOString().split('T')[0];
  }

  function nowStamp() {
    const d = new Date();
    return d.toISOString().slice(0, 16).replace('T', ' ');
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getHolder(id) {
    return state.policyHolders.find(h => h.id === id) || null;
  }

  function getPolicy(id) {
    return state.policies.find(p => p.id === id) || null;
  }

  function statusBadgeClass(status) {
    switch (status) {
      case 'Active':
      case 'Approved':
      case 'Paid':
        return 'badge-success';
      case 'Renewal Due':
      case 'Under Review':
      case 'Pending':
        return 'badge-warning';
      case 'Lapsed':
      case 'Rejected':
        return 'badge-danger';
      case 'Matured':
      case 'Submitted':
        return 'badge-info';
      default:
        return 'badge-neutral';
    }
  }

  function showToast(message, type = 'primary') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-circle-check'
      : type === 'warning' ? 'fa-triangle-exclamation'
      : type === 'danger' ? 'fa-circle-xmark'
      : 'fa-circle-info';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function askConfirmation(title, message, onConfirm) {
    const modal = document.getElementById('confirmModal');
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    modal.classList.remove('hidden');

    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');
    const closeBtn = document.getElementById('closeConfirmBtn');

    const cleanup = () => {
      modal.classList.add('hidden');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
    };

    okBtn.onclick = () => {
      cleanup();
      onConfirm();
    };
    cancelBtn.onclick = cleanup;
    closeBtn.onclick = cleanup;
  }

  function hasPermission(action) {
    const role = state.currentUser?.role || 'Agent';
    if (action === 'delete') return role === 'Admin';
    if (action === 'approve_claim') return role === 'Admin' || role === 'Manager';
    return true;
  }

  /* ------------------------------------------------------------------------
     4. Theme, Sidebar & Navigation
     ------------------------------------------------------------------------ */
  function initTheme() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(THEME_KEY) || 'light';
    } catch (e) {}
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    if (activeModule === 'dashboard') renderCharts();
  }

  function switchModule(moduleName, options = {}) {
    activeModule = moduleName;
    document.querySelectorAll('.module-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `module-${moduleName}`);
    });
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.module === moduleName);
    });

    // Close mobile sidebar if open
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');

    if (options.holderId) {
      activePortfolioHolderId = options.holderId;
    }

    renderActiveModule();
  }

  function renderActiveModule() {
    updateGlobalIndicators();
    switch (activeModule) {
      case 'dashboard': renderDashboard(); break;
      case 'register-holder': break;
      case 'issue-policy': renderIssuePolicyForm(); break;
      case 'holder-listing': renderHolderListing(); break;
      case 'holder-detail': renderPortfolioView(); break;
      case 'premium-collection': renderPremiumCollection(); break;
      case 'renewal-management': renderRenewals(); break;
      case 'claim-processing': renderClaims(); break;
      case 'communication-center': renderCommunications(); break;
      case 'reports-export': renderReports(); break;
    }
  }

  function updateGlobalIndicators() {
    const dueCount = state.renewals.filter(r => r.status === 'Renewal Due' || r.status === 'Lapsed').length;
    const pendingClaimsCount = state.claims.filter(c => c.status === 'Submitted' || c.status === 'Under Review').length;

    document.getElementById('navRenewalBadge').textContent = dueCount;
    document.getElementById('navClaimBadge').textContent = pendingClaimsCount;
    document.getElementById('alertsBadge').textContent = dueCount;

    // Populate alerts dropdown
    const alertsList = document.getElementById('alertsList');
    const dueItems = state.renewals.filter(r => r.status === 'Renewal Due' || r.status === 'Lapsed');
    if (dueItems.length === 0) {
      alertsList.innerHTML = `<div class="alert-item"><span class="help-text">All policies are up to date!</span></div>`;
    } else {
      alertsList.innerHTML = dueItems.map(r => {
        const pol = getPolicy(r.policy_id);
        const h = getHolder(r.holder_id);
        return `
          <div class="alert-item" data-jump-renewal="${r.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${escapeHTML(pol ? pol.policy_no : r.policy_id)}</strong>
              <span class="badge ${statusBadgeClass(r.status)}">${escapeHTML(r.status)}</span>
            </div>
            <div class="help-text">${escapeHTML(h ? h.name : 'Holder')} • Due ${escapeHTML(r.renewal_date)} • ${formatINR(r.premium_due)}</div>
          </div>
        `;
      }).join('');
    }

    // Active user badge
    const user = state.currentUser;
    if (user) {
      document.getElementById('activeUserName').textContent = user.name;
      document.getElementById('activeUserRole').textContent = user.role;
      document.getElementById('userAvatarInitial').textContent = user.name.charAt(0).toUpperCase();
    } else {
      document.getElementById('activeUserName').textContent = 'Guest';
      document.getElementById('activeUserRole').textContent = 'Signed Out';
      document.getElementById('userAvatarInitial').textContent = '?';
    }
  }

  /* ------------------------------------------------------------------------
     5. Module 1: Auth Gate & Role Switching
     ------------------------------------------------------------------------ */
  function openAuthModal(requireLogin = false) {
    const modal = document.getElementById('authModal');
    const closeBtn = document.getElementById('closeAuthModalBtn');
    closeBtn.style.display = requireLogin ? 'none' : 'inline-grid';
    modal.classList.remove('hidden');
  }

  function closeAuthModal() {
    if (!state.currentUser) {
      showToast('Please sign in or select a demo role to continue.', 'warning');
      return;
    }
    document.getElementById('authModal').classList.add('hidden');
  }

  function loginWithRole(role) {
    const user = state.users.find(u => u.role === role) || state.users[0];
    state.currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    saveState();
    updateGlobalIndicators();
    document.getElementById('authModal').classList.add('hidden');
    showToast(`Signed in as ${user.name} (${user.role})`, 'success');
    renderActiveModule();
  }

  /* ------------------------------------------------------------------------
     6. Module 2: Dashboard & Chart.js
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const totalHolders = state.policyHolders.length;
    const totalPremiums = state.premiums.reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const dueRenewals = state.renewals.filter(r => r.status === 'Renewal Due' || r.status === 'Lapsed').length;
    const pendingClaims = state.claims.filter(c => c.status === 'Submitted' || c.status === 'Under Review').length;

    document.getElementById('kpiHolders').textContent = totalHolders;
    document.getElementById('kpiPremiums').textContent = formatINR(totalPremiums);
    document.getElementById('kpiRenewals').textContent = dueRenewals;
    document.getElementById('kpiClaims').textContent = pendingClaims;

    // Upcoming Renewals Quick-Action
    const renewalsBody = document.getElementById('dashboardRenewalsBody');
    const dueList = state.renewals.filter(r => r.status === 'Renewal Due' || r.status === 'Lapsed').slice(0, 5);
    if (dueList.length === 0) {
      renewalsBody.innerHTML = `<tr><td colspan="5" class="help-text">No pending renewals right now.</td></tr>`;
    } else {
      renewalsBody.innerHTML = dueList.map(r => {
        const pol = getPolicy(r.policy_id);
        const h = getHolder(r.holder_id);
        return `
          <tr>
            <td><strong>${escapeHTML(pol ? pol.policy_no : r.policy_id)}</strong></td>
            <td>${escapeHTML(h ? h.name : 'Unknown')}</td>
            <td>${escapeHTML(r.renewal_date)}</td>
            <td><strong>${formatINR(r.premium_due)}</strong></td>
            <td>
              <button class="btn btn-sm btn-outline" data-quick-remind="${r.id}" title="Send Reminder">
                <i class="fa-solid fa-bell"></i>
              </button>
              <button class="btn btn-sm btn-primary" data-quick-collect="${r.policy_id}" title="Collect Premium">
                Collect
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    // Recent Activity
    const actList = document.getElementById('dashboardActivityList');
    const recentPayments = state.premiums.slice(-3).reverse().map(p => {
      const h = getHolder(p.holder_id);
      return {
        icon: 'fa-indian-rupee-sign',
        title: `Premium ${formatINR(p.amount)} collected`,
        sub: `${h ? h.name : 'Holder'} • ${p.receipt_no} (${p.payment_method})`,
        date: p.payment_date
      };
    });
    const recentComms = state.communications.slice(-2).reverse().map(c => {
      const h = getHolder(c.holder_id);
      return {
        icon: 'fa-paper-plane',
        title: `${c.channel}: ${c.subject}`,
        sub: `To ${h ? h.name : 'Holder'}`,
        date: c.sent_date
      };
    });
    const merged = [...recentPayments, ...recentComms].slice(0, 5);
    actList.innerHTML = merged.map(item => `
      <li class="activity-item">
        <div class="activity-dot"><i class="fa-solid ${item.icon}"></i></div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:0.86rem;">${escapeHTML(item.title)}</div>
          <div class="help-text">${escapeHTML(item.sub)} • ${escapeHTML(item.date)}</div>
        </div>
      </li>
    `).join('');

    renderCharts();
  }

  function renderCharts() {
    if (typeof Chart === 'undefined') return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#CBD5E1' : '#475569';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.06)';

    // 1. Policy Distribution by Type (Doughnut)
    const typeCounts = {};
    state.policies.forEach(p => {
      typeCounts[p.policy_type] = (typeCounts[p.policy_type] || 0) + 1;
    });
    const typeLabels = Object.keys(typeCounts);
    const typeData = Object.values(typeCounts);

    const ctx1 = document.getElementById('policyTypeChart');
    if (charts.policyType) charts.policyType.destroy();
    charts.policyType = new Chart(ctx1, {
      type: 'doughnut',
      data: {
        labels: typeLabels,
        datasets: [{
          data: typeData,
          backgroundColor: ['#7C3AED', '#10B981', '#F59E0B', '#3B82F6', '#EC4899', '#6366F1'],
          borderWidth: 2,
          borderColor: isDark ? '#111827' : '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: textColor, boxWidth: 12, padding: 14 }
          }
        }
      }
    });

    // 2. Monthly Premium Collections vs. Claims (Bar + Line)
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthKeys = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];

    const premSeries = monthKeys.map(mk =>
      state.premiums.filter(p => p.payment_date.startsWith(mk)).reduce((s, p) => s + Number(p.amount || 0), 0)
    );
    const claimSeries = monthKeys.map(mk =>
      state.claims.filter(c => c.claim_date.startsWith(mk)).reduce((s, c) => s + Number(c.amount || 0), 0)
    );

    const ctx2 = document.getElementById('collectionsClaimsChart');
    if (charts.collectionsClaims) charts.collectionsClaims.destroy();
    charts.collectionsClaims = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Premium Collected (₹)',
            data: premSeries,
            backgroundColor: '#7C3AED',
            borderRadius: 6
          },
          {
            label: 'Claims Filed (₹)',
            data: claimSeries,
            type: 'line',
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            tension: 0.35,
            fill: true,
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: textColor }, grid: { display: false } },
          y: {
            ticks: {
              color: textColor,
              callback: v => '₹' + (v >= 100000 ? (v / 100000).toFixed(1) + 'L' : (v / 1000) + 'K')
            },
            grid: { color: gridColor }
          }
        },
        plugins: {
          legend: { labels: { color: textColor } }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Module 3: Policy Holder Registration
     ------------------------------------------------------------------------ */
  function handleRegisterHolder(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const dob = document.getElementById('regDob').value;
    const gender = document.getElementById('regGender').value;
    const occupation = document.getElementById('regOccupation').value.trim();
    const income = Number(document.getElementById('regIncome').value);
    const address = document.getElementById('regAddress').value.trim();
    const nominee = document.getElementById('regNominee').value.trim();
    const nominee_relation = document.getElementById('regNomineeRelation').value;

    if (!name || !email || !phone || !dob || !gender || !occupation || !income || !address || !nominee || !nominee_relation) {
      showToast('Please fill in all required policy holder fields.', 'warning');
      return;
    }

    const nextNum = 1001 + state.policyHolders.length + Math.floor(Math.random() * 50);
    const newHolder = {
      id: `PH-${nextNum}`,
      name,
      email,
      phone,
      address,
      dob,
      gender,
      nominee,
      nominee_relation,
      occupation,
      income,
      created_at: todayISO()
    };

    state.policyHolders.unshift(newHolder);
    saveState();
    e.target.reset();
    showToast(`Policy holder ${name} (${newHolder.id}) registered!`, 'success');
    switchModule('holder-listing');
  }

  /* ------------------------------------------------------------------------
     8. Module 4: Policy Issuance
     ------------------------------------------------------------------------ */
  function renderIssuePolicyForm() {
    const select = document.getElementById('issHolderId');
    const currentVal = select.value;
    select.innerHTML = state.policyHolders.map(h =>
      `<option value="${h.id}">${escapeHTML(h.name)} (${escapeHTML(h.id)})</option>`
    ).join('');
    if (currentVal && getHolder(currentVal)) select.value = currentVal;

    const startInput = document.getElementById('issStartDate');
    if (!startInput.value) startInput.value = todayISO();
    updatePolicyEstimate();
  }

  function calculateEstimatedPremium(sumAssured, term, policyType, frequency) {
    const rateMap = {
      'Term Insurance': 0.0018,
      'Health Insurance': 0.014,
      'Endowment Plan': 0.032,
      'Money Back Plan': 0.036,
      'Child Plan': 0.028,
      'Pension Plan': 0.030
    };
    const freqDivisor = {
      'Yearly': 1,
      'Half-Yearly': 1.96,
      'Quarterly': 3.88,
      'Monthly': 11.5,
      'Single Premium': 1 / Math.max(1, term * 0.65)
    };
    const baseAnnual = (Number(sumAssured) || 0) * (rateMap[policyType] || 0.02);
    const termFactor = policyType === 'Term Insurance' ? 1 + (term * 0.01) : Math.max(0.75, 1.15 - term * 0.01);
    const installment = Math.round((baseAnnual * termFactor) / (freqDivisor[frequency] || 1));
    return Math.max(1500, installment);
  }

  function updatePolicyEstimate() {
    const type = document.getElementById('issPolicyType').value;
    const sum = Number(document.getElementById('issSumAssured').value) || 0;
    const term = Number(document.getElementById('issTerm').value) || 1;
    const freq = document.getElementById('issFrequency').value;
    const start = document.getElementById('issStartDate').value || todayISO();

    const est = calculateEstimatedPremium(sum, term, type, freq);
    const startDateObj = new Date(start);
    const endDateObj = new Date(startDateObj);
    endDateObj.setFullYear(endDateObj.getFullYear() + term);

    document.getElementById('estPremiumDisplay').textContent = formatINR(est);
    document.getElementById('estFrequencyDisplay').textContent = `per ${freq}`;
    document.getElementById('estSumDisplay').textContent = formatINR(sum);
    document.getElementById('estTermDisplay').textContent = `${term} Years`;
    document.getElementById('estEndDateDisplay').textContent = endDateObj.toISOString().split('T')[0];
    document.getElementById('estTypeDisplay').textContent = type;
  }

  function handleIssuePolicy(e) {
    e.preventDefault();
    const holderId = document.getElementById('issHolderId').value;
    const policyType = document.getElementById('issPolicyType').value;
    const sumAssured = Number(document.getElementById('issSumAssured').value);
    const term = Number(document.getElementById('issTerm').value);
    const frequency = document.getElementById('issFrequency').value;
    const startDate = document.getElementById('issStartDate').value;
    const fileInput = document.getElementById('issDocUpload');
    const docName = fileInput.files[0] ? fileInput.files[0].name : `${policyType.replace(/\s+/g, '_')}_Bond.pdf`;

    if (!holderId || !sumAssured || !term || !startDate) {
      showToast('Please complete all policy issuance fields.', 'warning');
      return;
    }

    const estPremium = calculateEstimatedPremium(sumAssured, term, policyType, frequency);
    const endDateObj = new Date(startDate);
    endDateObj.setFullYear(endDateObj.getFullYear() + term);

    const prefix = policyType.slice(0, 3).toUpperCase();
    const policyNo = `PP-${prefix}-${Math.floor(10000 + Math.random() * 89999)}`;
    const newPolicy = {
      id: `POL-${Date.now().toString().slice(-5)}`,
      policy_no: policyNo,
      holder_id: holderId,
      policy_type: policyType,
      premium_amount: estPremium,
      term,
      sum_assured: sumAssured,
      start_date: startDate,
      end_date: endDateObj.toISOString().split('T')[0],
      payment_frequency: frequency,
      status: 'Active',
      document_name: docName
    };

    state.policies.unshift(newPolicy);
    saveState();
    e.target.reset();
    document.getElementById('issDocInfo').textContent = 'No file selected';
    showToast(`Policy ${policyNo} issued successfully!`, 'success');
    switchModule('holder-detail', { holderId });
  }

  /* ------------------------------------------------------------------------
     9. Module 5: Policy Holder Listing
     ------------------------------------------------------------------------ */
  function renderHolderListing() {
    const query = document.getElementById('holderSearchInput').value.trim().toLowerCase();
    const typeFilter = document.getElementById('filterPolicyType').value;
    const statusFilter = document.getElementById('filterPolicyStatus').value;
    const dateFilter = document.getElementById('filterRegDate').value;

    const filtered = state.policyHolders.filter(h => {
      const matchesQuery = !query ||
        h.name.toLowerCase().includes(query) ||
        h.id.toLowerCase().includes(query) ||
        h.email.toLowerCase().includes(query) ||
        h.phone.toLowerCase().includes(query);

      const holderPolicies = state.policies.filter(p => p.holder_id === h.id);
      const matchesType = !typeFilter || holderPolicies.some(p => p.policy_type === typeFilter);
      const matchesStatus = !statusFilter || holderPolicies.some(p => p.status === statusFilter);
      const matchesDate = !dateFilter || h.created_at === dateFilter;

      return matchesQuery && matchesType && matchesStatus && matchesDate;
    });

    const tbody = document.getElementById('holderListingBody');
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="help-text">No policy holders match the current filters.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(h => {
      const pols = state.policies.filter(p => p.holder_id === h.id);
      const primaryStatus = pols.find(p => p.status === 'Renewal Due')?.status
        || pols[0]?.status
        || 'No Policy';

      return `
        <tr>
          <td><strong>${escapeHTML(h.id)}</strong></td>
          <td>
            <div style="font-weight:600;">${escapeHTML(h.name)}</div>
            <div class="help-text">${escapeHTML(h.email)} • ${escapeHTML(h.phone)}</div>
          </td>
          <td>${escapeHTML(h.occupation)}</td>
          <td><span class="badge badge-purple">${pols.length} ${pols.length === 1 ? 'Policy' : 'Policies'}</span></td>
          <td><span class="badge ${statusBadgeClass(primaryStatus)}">${escapeHTML(primaryStatus)}</span></td>
          <td>${escapeHTML(h.created_at)}</td>
          <td>
            <div class="action-group">
              <button class="btn btn-sm btn-outline" data-view-holder="${h.id}">View Profile</button>
              <button class="btn btn-sm btn-primary" data-issue-for="${h.id}">Issue Policy</button>
              <button class="btn btn-sm btn-danger" data-delete-holder="${h.id}" title="Delete Holder">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     10. Module 6: Policy Holder Detail View (Portfolio View)
     ------------------------------------------------------------------------ */
  function renderPortfolioView() {
    const select = document.getElementById('portfolioHolderSelect');
    select.innerHTML = state.policyHolders.map(h =>
      `<option value="${h.id}">${escapeHTML(h.name)} (${escapeHTML(h.id)})</option>`
    ).join('');

    if (!activePortfolioHolderId || !getHolder(activePortfolioHolderId)) {
      activePortfolioHolderId = state.policyHolders[0]?.id || null;
    }
    if (activePortfolioHolderId) select.value = activePortfolioHolderId;

    const holder = getHolder(activePortfolioHolderId);
    const container = document.getElementById('portfolioContainer');
    if (!holder) {
      container.innerHTML = `<div class="card card-body">No policy holders available.</div>`;
      return;
    }

    const policies = state.policies.filter(p => p.holder_id === holder.id);
    const payments = state.premiums.filter(p => p.holder_id === holder.id);
    const claims = state.claims.filter(c => c.holder_id === holder.id);
    const totalSumAssured = policies.reduce((s, p) => s + Number(p.sum_assured || 0), 0);
    const totalPaid = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

    container.innerHTML = `
      <div class="portfolio-grid">
        <div class="card">
          <div class="card-body">
            <div class="profile-hero">
              <div class="profile-avatar-lg">${escapeHTML(holder.name.charAt(0))}</div>
              <div>
                <h3>${escapeHTML(holder.name)}</h3>
                <span class="badge badge-purple">${escapeHTML(holder.id)}</span>
              </div>
            </div>
            <ul class="profile-kv">
              <li><span>Email</span><strong>${escapeHTML(holder.email)}</strong></li>
              <li><span>Phone</span><strong>${escapeHTML(holder.phone)}</strong></li>
              <li><span>DOB / Gender</span><strong>${escapeHTML(holder.dob)} (${escapeHTML(holder.gender)})</strong></li>
              <li><span>Occupation</span><strong>${escapeHTML(holder.occupation)}</strong></li>
              <li><span>Annual Income</span><strong>${formatINR(holder.income)}</strong></li>
              <li><span>Nominee</span><strong>${escapeHTML(holder.nominee)} (${escapeHTML(holder.nominee_relation)})</strong></li>
              <li><span>Address</span><strong style="text-align:right;max-width:190px;">${escapeHTML(holder.address)}</strong></li>
              <li><span>Total Sum Assured</span><strong class="text-purple">${formatINR(totalSumAssured)}</strong></li>
              <li><span>Total Premiums Paid</span><strong>${formatINR(totalPaid)}</strong></li>
            </ul>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="card">
            <div class="card-header">
              <h3><i class="fa-solid fa-file-contract text-purple"></i> Owned Policies (${policies.length})</h3>
              <button class="btn btn-sm btn-primary" data-issue-for="${holder.id}"><i class="fa-solid fa-plus"></i> Issue New</button>
            </div>
            <div class="card-body table-responsive">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Policy No</th>
                    <th>Plan Type</th>
                    <th>Sum Assured</th>
                    <th>Premium</th>
                    <th>Term</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${policies.length ? policies.map(p => `
                    <tr>
                      <td><strong>${escapeHTML(p.policy_no)}</strong><div class="help-text">${escapeHTML(p.document_name)}</div></td>
                      <td>${escapeHTML(p.policy_type)}</td>
                      <td>${formatINR(p.sum_assured)}</td>
                      <td>${formatINR(p.premium_amount)} <span class="help-text">(${escapeHTML(p.payment_frequency)})</span></td>
                      <td>${p.term} yrs<div class="help-text">Ends ${escapeHTML(p.end_date)}</div></td>
                      <td><span class="badge ${statusBadgeClass(p.status)}">${escapeHTML(p.status)}</span></td>
                    </tr>
                  `).join('') : `<tr><td colspan="6" class="help-text">No policies issued yet.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3><i class="fa-solid fa-receipt text-purple"></i> Payment History (${payments.length})</h3>
            </div>
            <div class="card-body table-responsive">
              <table class="data-table">
                <thead>
                  <tr><th>Receipt No</th><th>Date</th><th>Mode</th><th>Amount</th><th>Status</th></tr>
                </thead>
                <tbody>
                  ${payments.length ? payments.map(pay => `
                    <tr>
                      <td><strong>${escapeHTML(pay.receipt_no)}</strong></td>
                      <td>${escapeHTML(pay.payment_date)}</td>
                      <td>${escapeHTML(pay.payment_method)}</td>
                      <td>${formatINR(pay.amount)}</td>
                      <td><span class="badge badge-success">${escapeHTML(pay.status)}</span></td>
                    </tr>
                  `).join('') : `<tr><td colspan="5" class="help-text">No payment records found.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3><i class="fa-solid fa-file-medical text-purple"></i> Claim History (${claims.length})</h3>
            </div>
            <div class="card-body table-responsive">
              <table class="data-table">
                <thead>
                  <tr><th>Claim No</th><th>Date</th><th>Amount</th><th>Description</th><th>Status</th></tr>
                </thead>
                <tbody>
                  ${claims.length ? claims.map(c => `
                    <tr>
                      <td><strong>${escapeHTML(c.claim_no)}</strong></td>
                      <td>${escapeHTML(c.claim_date)}</td>
                      <td>${formatINR(c.amount)}</td>
                      <td>${escapeHTML(c.description)}</td>
                      <td><span class="badge ${statusBadgeClass(c.status)}">${escapeHTML(c.status)}</span></td>
                    </tr>
                  `).join('') : `<tr><td colspan="5" class="help-text">No claims filed for this holder.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     11. Module 7: Premium Collection & Receipt Modal
     ------------------------------------------------------------------------ */
  function renderPremiumCollection(preselectPolicyId = null) {
    const select = document.getElementById('premPolicyId');
    const eligible = state.policies.filter(p => p.status !== 'Matured');
    select.innerHTML = eligible.map(p => {
      const h = getHolder(p.holder_id);
      return `<option value="${p.id}">${escapeHTML(p.policy_no)} — ${escapeHTML(h ? h.name : '')} (${escapeHTML(p.status)})</option>`;
    }).join('');

    if (preselectPolicyId && eligible.some(p => p.id === preselectPolicyId)) {
      select.value = preselectPolicyId;
    }

    const selectedPol = getPolicy(select.value);
    document.getElementById('premAmount').value = selectedPol ? selectedPol.premium_amount : '';
    const dateInput = document.getElementById('premDate');
    if (!dateInput.value) dateInput.value = todayISO();

    const tbody = document.getElementById('premiumHistoryBody');
    const sorted = [...state.premiums].reverse();
    tbody.innerHTML = sorted.map(pay => {
      const pol = getPolicy(pay.policy_id);
      const h = getHolder(pay.holder_id);
      return `
        <tr>
          <td><strong>${escapeHTML(pay.receipt_no)}</strong></td>
          <td>
            <div>${escapeHTML(pol ? pol.policy_no : pay.policy_id)}</div>
            <div class="help-text">${escapeHTML(h ? h.name : '')}</div>
          </td>
          <td>${escapeHTML(pay.payment_date)}</td>
          <td>${escapeHTML(pay.payment_method)}</td>
          <td><strong>${formatINR(pay.amount)}</strong></td>
          <td>
            <button class="btn btn-sm btn-outline" data-view-receipt="${pay.id}">
              <i class="fa-solid fa-receipt"></i> View
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleCollectPremium(e) {
    e.preventDefault();
    const policyId = document.getElementById('premPolicyId').value;
    const amount = Number(document.getElementById('premAmount').value);
    const method = document.getElementById('premMethod').value;
    const paymentDate = document.getElementById('premDate').value || todayISO();

    const pol = getPolicy(policyId);
    if (!pol || !amount) {
      showToast('Please select a valid policy and amount.', 'warning');
      return;
    }

    const receiptNo = `RCP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPay = {
      id: `PAY-${Date.now().toString().slice(-5)}`,
      policy_id: pol.id,
      holder_id: pol.holder_id,
      payment_date: paymentDate,
      amount,
      payment_method: method,
      receipt_no: receiptNo,
      status: 'Paid'
    };

    state.premiums.push(newPay);

    if (pol.status === 'Renewal Due' || pol.status === 'Lapsed') {
      pol.status = 'Active';
    }
    state.renewals.forEach(r => {
      if (r.policy_id === pol.id) r.status = 'Renewed';
    });

    saveState();
    renderPremiumCollection();
    updateGlobalIndicators();
    showToast(`Payment ${formatINR(amount)} recorded (${receiptNo})!`, 'success');
    openReceiptModal(newPay.id);
  }

  function openReceiptModal(paymentId) {
    const pay = state.premiums.find(p => p.id === paymentId);
    if (!pay) return;
    currentReceiptId = paymentId;
    const pol = getPolicy(pay.policy_id);
    const holder = getHolder(pay.holder_id);

    document.getElementById('receiptPrintArea').innerHTML = `
      <div class="receipt-banner">
        <div>
          <h2 style="color:#7C3AED;margin-bottom:2px;">PolicyPro Insurance Services</h2>
          <p style="font-size:0.8rem;color:#64748B;">IRDAI Registered Corporate Agency • Mumbai &amp; NCR</p>
        </div>
        <div style="text-align:right;">
          <strong style="font-size:1rem;">${escapeHTML(pay.receipt_no)}</strong>
          <div style="font-size:0.8rem;color:#64748B;">Date: ${escapeHTML(pay.payment_date)}</div>
        </div>
      </div>
      <div class="receipt-grid">
        <div><span style="color:#64748B;">Policy Holder:</span><br/><strong>${escapeHTML(holder ? holder.name : '—')}</strong></div>
        <div><span style="color:#64748B;">Policy Number:</span><br/><strong>${escapeHTML(pol ? pol.policy_no : pay.policy_id)}</strong></div>
        <div><span style="color:#64748B;">Plan Type:</span><br/><strong>${escapeHTML(pol ? pol.policy_type : '—')}</strong></div>
        <div><span style="color:#64748B;">Payment Mode:</span><br/><strong>${escapeHTML(pay.payment_method)}</strong></div>
        <div><span style="color:#64748B;">Holder Phone:</span><br/><strong>${escapeHTML(holder ? holder.phone : '—')}</strong></div>
        <div><span style="color:#64748B;">Status:</span><br/><strong style="color:#059669;">PAID &amp; VERIFIED</strong></div>
      </div>
      <div class="receipt-amount-box">
        <span>Total Premium Received</span>
        <span>${formatINR(pay.amount)}</span>
      </div>
      <p style="margin-top:14px;font-size:0.75rem;color:#64748B;">This is a computer-generated official receipt from PolicyPro.</p>
    `;

    document.getElementById('receiptModal').classList.remove('hidden');
  }

  function downloadCurrentReceipt() {
    const content = document.getElementById('receiptPrintArea').innerHTML;
    const pay = state.premiums.find(p => p.id === currentReceiptId);
    const filename = `${pay ? pay.receipt_no : 'PolicyPro_Receipt'}.html`;
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${filename}</title><style>body{font-family:Inter,Arial,sans-serif;padding:32px;max-width:640px;margin:auto;}.receipt-banner{display:flex;justify-content:space-between;border-bottom:2px solid #7C3AED;padding-bottom:14px;margin-bottom:18px;}.receipt-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px;}.receipt-amount-box{background:#EDE7FF;color:#6D28D9;padding:14px 18px;border-radius:10px;display:flex;justify-content:space-between;font-weight:700;font-size:1.1rem;}</style></head><body>${content}</body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     12. Module 8: Renewal Management
     ------------------------------------------------------------------------ */
  function renderRenewals() {
    const tbody = document.getElementById('renewalsTableBody');
    if (state.renewals.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="help-text">No renewal records found.</td></tr>`;
      return;
    }

    tbody.innerHTML = state.renewals.map(r => {
      const pol = getPolicy(r.policy_id);
      const h = getHolder(r.holder_id);
      const isDone = r.status === 'Renewed';
      return `
        <tr>
          <td><strong>${escapeHTML(pol ? pol.policy_no : r.policy_id)}</strong></td>
          <td>${escapeHTML(h ? h.name : 'Unknown')}<div class="help-text">${escapeHTML(h ? h.phone : '')}</div></td>
          <td>${escapeHTML(pol ? pol.policy_type : '—')}</td>
          <td>${escapeHTML(r.renewal_date)}</td>
          <td><strong>${formatINR(r.premium_due)}</strong></td>
          <td><span class="badge ${statusBadgeClass(r.status === 'Renewed' ? 'Active' : r.status)}">${escapeHTML(r.status)}</span></td>
          <td>${r.reminder_sent ? '<span class="badge badge-success">Sent</span>' : '<span class="badge badge-neutral">Pending</span>'}</td>
          <td>
            <div class="action-group">
              <button class="btn btn-sm btn-outline" data-send-reminder="${r.id}" ${isDone ? 'disabled' : ''}>
                <i class="fa-solid fa-bell"></i> Send Reminder
              </button>
              <button class="btn btn-sm btn-primary" data-renew-policy="${r.id}" ${isDone ? 'disabled' : ''}>
                <i class="fa-solid fa-arrows-rotate"></i> Renew Policy
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function sendRenewalReminder(renewalId) {
    const r = state.renewals.find(item => item.id === renewalId);
    if (!r) return;
    const pol = getPolicy(r.policy_id);
    const h = getHolder(r.holder_id);

    r.reminder_sent = true;
    state.communications.unshift({
      id: `COM-${Date.now().toString().slice(-5)}`,
      holder_id: r.holder_id,
      channel: 'Email',
      subject: `Renewal Reminder – ${pol ? pol.policy_no : r.policy_id}`,
      message: `Dear ${h ? h.name : 'Customer'}, your premium of ${formatINR(r.premium_due)} is due on ${r.renewal_date}.`,
      sent_date: nowStamp()
    });

    saveState();
    renderActiveModule();
    showToast(`Renewal reminder sent to ${h ? h.name : 'holder'}!`, 'success');
  }

  function processPolicyRenewal(renewalId) {
    const r = state.renewals.find(item => item.id === renewalId);
    if (!r) return;
    const pol = getPolicy(r.policy_id);
    const h = getHolder(r.holder_id);

    const nextDate = new Date(r.renewal_date);
    nextDate.setFullYear(nextDate.getFullYear() + 1);
    r.renewal_date = nextDate.toISOString().split('T')[0];
    r.status = 'Renewed';
    if (pol) pol.status = 'Active';

    const receiptNo = `RCP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPay = {
      id: `PAY-${Date.now().toString().slice(-5)}`,
      policy_id: r.policy_id,
      holder_id: r.holder_id,
      payment_date: todayISO(),
      amount: r.premium_due,
      payment_method: 'UPI',
      receipt_no: receiptNo,
      status: 'Paid'
    };
    state.premiums.push(newPay);

    saveState();
    renderActiveModule();
    showToast(`Policy renewed for ${h ? h.name : 'holder'} (${receiptNo})!`, 'success');
  }

  /* ------------------------------------------------------------------------
     13. Module 9: Claim Processing
     ------------------------------------------------------------------------ */
  function renderClaims() {
    const select = document.getElementById('claimPolicyId');
    select.innerHTML = state.policies.map(p => {
      const h = getHolder(p.holder_id);
      return `<option value="${p.id}">${escapeHTML(p.policy_no)} — ${escapeHTML(h ? h.name : '')} (${escapeHTML(p.policy_type)})</option>`;
    }).join('');

    const dateInput = document.getElementById('claimDate');
    if (!dateInput.value) dateInput.value = todayISO();

    const tbody = document.getElementById('claimsTableBody');
    tbody.innerHTML = state.claims.map(c => {
      const pol = getPolicy(c.policy_id);
      const h = getHolder(c.holder_id);
      return `
        <tr>
          <td><strong>${escapeHTML(c.claim_no)}</strong></td>
          <td>
            <div style="font-weight:600;">${escapeHTML(h ? h.name : '')}</div>
            <div class="help-text">${escapeHTML(pol ? pol.policy_no : c.policy_id)}</div>
          </td>
          <td>${escapeHTML(c.claim_date)}</td>
          <td><strong>${formatINR(c.amount)}</strong></td>
          <td><span class="help-text">${escapeHTML(c.document_name)}</span></td>
          <td><span class="badge ${statusBadgeClass(c.status)}">${escapeHTML(c.status)}</span></td>
          <td>
            <div class="action-group">
              ${c.status === 'Submitted' ? `<button class="btn btn-sm btn-outline" data-claim-status="${c.id}:Under Review">Review</button>` : ''}
              ${(c.status === 'Submitted' || c.status === 'Under Review') ? `
                <button class="btn btn-sm btn-success" data-claim-status="${c.id}:Approved">Approve</button>
                <button class="btn btn-sm btn-danger" data-claim-status="${c.id}:Rejected">Reject</button>
              ` : '<span class="help-text">Closed</span>'}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleFileClaim(e) {
    e.preventDefault();
    const policyId = document.getElementById('claimPolicyId').value;
    const amount = Number(document.getElementById('claimAmount').value);
    const claimDate = document.getElementById('claimDate').value || todayISO();
    const description = document.getElementById('claimDescription').value.trim();
    const fileInput = document.getElementById('claimDocUpload');
    const docName = fileInput.files[0] ? fileInput.files[0].name : 'Supporting_Claim_Doc.pdf';

    const pol = getPolicy(policyId);
    if (!pol || !amount || !description) {
      showToast('Please complete all claim details.', 'warning');
      return;
    }

    const newClaim = {
      id: `CLM-${Date.now().toString().slice(-5)}`,
      claim_no: `CLM-2026-${Math.floor(110 + Math.random() * 889)}`,
      policy_id: pol.id,
      holder_id: pol.holder_id,
      claim_date: claimDate,
      amount,
      status: 'Submitted',
      description,
      document_name: docName
    };

    state.claims.unshift(newClaim);
    saveState();
    e.target.reset();
    document.getElementById('claimDocInfo').textContent = 'No file selected';
    renderClaims();
    updateGlobalIndicators();
    showToast(`Claim ${newClaim.claim_no} submitted for review.`, 'success');
  }

  function updateClaimStatus(claimId, nextStatus) {
    if ((nextStatus === 'Approved' || nextStatus === 'Rejected') && !hasPermission('approve_claim')) {
      showToast('Access Restricted: Only Admin or Manager can approve/reject claims.', 'danger');
      return;
    }
    const claim = state.claims.find(c => c.id === claimId);
    if (!claim) return;
    claim.status = nextStatus;
    saveState();
    renderClaims();
    updateGlobalIndicators();
    showToast(`Claim ${claim.claim_no} marked as ${nextStatus}.`, 'success');
  }

  /* ------------------------------------------------------------------------
     14. Module 10: Communication Center
     ------------------------------------------------------------------------ */
  function renderCommunications() {
    const select = document.getElementById('commTarget');
    const current = select.value;
    select.innerHTML = `
      <option value="BULK_RENEWAL_DUE">Bulk: All Renewal Due Holders</option>
      ${state.policyHolders.map(h => `<option value="${h.id}">${escapeHTML(h.name)} (${escapeHTML(h.phone)})</option>`).join('')}
    `;
    if (current) select.value = current;

    const search = document.getElementById('commSearchInput').value.trim().toLowerCase();
    const tbody = document.getElementById('commLogBody');
    const filtered = state.communications.filter(c => {
      const h = getHolder(c.holder_id);
      const text = `${c.subject} ${c.message} ${c.channel} ${h ? h.name : ''}`.toLowerCase();
      return !search || text.includes(search);
    });

    tbody.innerHTML = filtered.map(c => {
      const h = getHolder(c.holder_id);
      return `
        <tr>
          <td style="white-space:nowrap;">${escapeHTML(c.sent_date)}</td>
          <td><strong>${escapeHTML(h ? h.name : 'Holder')}</strong></td>
          <td><span class="badge badge-purple">${escapeHTML(c.channel)}</span></td>
          <td>
            <div style="font-weight:600;">${escapeHTML(c.subject)}</div>
            <div class="help-text">${escapeHTML(c.message)}</div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleSendCommunication(e) {
    e.preventDefault();
    const target = document.getElementById('commTarget').value;
    const channel = document.getElementById('commChannel').value;
    const subject = document.getElementById('commSubject').value.trim();
    const message = document.getElementById('commMessage').value.trim();

    if (!subject || !message) {
      showToast('Please enter a subject and message.', 'warning');
      return;
    }

    if (target === 'BULK_RENEWAL_DUE') {
      const dueHolderIds = [...new Set(
        state.renewals.filter(r => r.status === 'Renewal Due' || r.status === 'Lapsed').map(r => r.holder_id)
      )];
      if (dueHolderIds.length === 0) {
        showToast('No Renewal Due holders to message.', 'warning');
        return;
      }
      dueHolderIds.forEach(hid => {
        state.communications.unshift({
          id: `COM-${Date.now().toString().slice(-5)}-${hid}`,
          holder_id: hid,
          channel,
          subject,
          message,
          sent_date: nowStamp()
        });
      });
      showToast(`Bulk ${channel} sent to ${dueHolderIds.length} Renewal Due holders!`, 'success');
    } else {
      state.communications.unshift({
        id: `COM-${Date.now().toString().slice(-5)}`,
        holder_id: target,
        channel,
        subject,
        message,
        sent_date: nowStamp()
      });
      const h = getHolder(target);
      showToast(`${channel} sent to ${h ? h.name : 'holder'}!`, 'success');
    }

    saveState();
    e.target.reset();
    renderCommunications();
  }

  /* ------------------------------------------------------------------------
     15. Module 11: Reports & CSV/PDF Export
     ------------------------------------------------------------------------ */
  function getReportDataset(tab) {
    if (tab === 'holders') {
      return {
        headers: ['Holder ID', 'Full Name', 'Email', 'Phone', 'Occupation', 'Annual Income (INR)', 'Registered Date'],
        rows: state.policyHolders.map(h => [h.id, h.name, h.email, h.phone, h.occupation, h.income, h.created_at]),
        summary: `<strong>Total Holders:</strong> ${state.policyHolders.length} &nbsp;|&nbsp; <strong>Combined Income:</strong> ${formatINR(state.policyHolders.reduce((s, h) => s + Number(h.income || 0), 0))}`
      };
    }
    if (tab === 'premiums') {
      const total = state.premiums.reduce((s, p) => s + Number(p.amount || 0), 0);
      return {
        headers: ['Receipt No', 'Policy No', 'Holder Name', 'Payment Date', 'Mode', 'Amount (INR)', 'Status'],
        rows: state.premiums.map(p => [
          p.receipt_no,
          getPolicy(p.policy_id)?.policy_no || p.policy_id,
          getHolder(p.holder_id)?.name || p.holder_id,
          p.payment_date,
          p.payment_method,
          p.amount,
          p.status
        ]),
        summary: `<strong>Total Receipts:</strong> ${state.premiums.length} &nbsp;|&nbsp; <strong>Total Collected:</strong> ${formatINR(total)}`
      };
    }
    if (tab === 'renewals') {
      const totalDue = state.renewals.filter(r => r.status !== 'Renewed').reduce((s, r) => s + Number(r.premium_due || 0), 0);
      return {
        headers: ['Policy No', 'Holder Name', 'Renewal Date', 'Premium Due (INR)', 'Status', 'Reminder Sent'],
        rows: state.renewals.map(r => [
          getPolicy(r.policy_id)?.policy_no || r.policy_id,
          getHolder(r.holder_id)?.name || r.holder_id,
          r.renewal_date,
          r.premium_due,
          r.status,
          r.reminder_sent ? 'Yes' : 'No'
        ]),
        summary: `<strong>Tracked Renewals:</strong> ${state.renewals.length} &nbsp;|&nbsp; <strong>Outstanding Due:</strong> ${formatINR(totalDue)}`
      };
    }
    const totalClaimed = state.claims.reduce((s, c) => s + Number(c.amount || 0), 0);
    return {
      headers: ['Claim No', 'Policy No', 'Holder Name', 'Claim Date', 'Amount (INR)', 'Status', 'Description'],
      rows: state.claims.map(c => [
        c.claim_no,
        getPolicy(c.policy_id)?.policy_no || c.policy_id,
        getHolder(c.holder_id)?.name || c.holder_id,
        c.claim_date,
        c.amount,
        c.status,
        c.description
      ]),
      summary: `<strong>Total Claims:</strong> ${state.claims.length} &nbsp;|&nbsp; <strong>Total Claimed Value:</strong> ${formatINR(totalClaimed)}`
    };
  }

  function renderReports() {
    document.querySelectorAll('#reportTabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.report === activeReportTab);
    });
    const dataset = getReportDataset(activeReportTab);
    document.getElementById('reportSummaryStrip').innerHTML = dataset.summary;
    document.getElementById('reportTableHead').innerHTML =
      `<tr>${dataset.headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr>`;
    document.getElementById('reportTableBody').innerHTML = dataset.rows.map(row =>
      `<tr>${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join('')}</tr>`
    ).join('');
  }

  function exportReportCSV() {
    const dataset = getReportDataset(activeReportTab);
    const csvLines = [
      dataset.headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','),
      ...dataset.rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PolicyPro_${activeReportTab}_report_${todayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${activeReportTab} CSV report!`, 'success');
  }

  /* ------------------------------------------------------------------------
     16. Global Quick Search
     ------------------------------------------------------------------------ */
  function handleGlobalSearch(query) {
    const dropdown = document.getElementById('globalSearchDropdown');
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.classList.add('hidden');
      return;
    }

    const holderHits = state.policyHolders
      .filter(h => h.name.toLowerCase().includes(q) || h.id.toLowerCase().includes(q) || h.phone.includes(q))
      .slice(0, 4)
      .map(h => ({ type: 'Holder', label: h.name, sub: `${h.id} • ${h.phone}`, action: () => switchModule('holder-detail', { holderId: h.id }) }));

    const policyHits = state.policies
      .filter(p => p.policy_no.toLowerCase().includes(q) || p.policy_type.toLowerCase().includes(q))
      .slice(0, 4)
      .map(p => ({ type: 'Policy', label: p.policy_no, sub: `${p.policy_type} • ${p.status}`, action: () => switchModule('holder-detail', { holderId: p.holder_id }) }));

    const claimHits = state.claims
      .filter(c => c.claim_no.toLowerCase().includes(q))
      .slice(0, 3)
      .map(c => ({ type: 'Claim', label: c.claim_no, sub: `${formatINR(c.amount)} • ${c.status}`, action: () => switchModule('claim-processing') }));

    const results = [...holderHits, ...policyHits, ...claimHits];
    if (results.length === 0) {
      dropdown.innerHTML = `<div class="search-result-item"><span class="help-text">No matching records found.</span></div>`;
    } else {
      dropdown.innerHTML = results.map((r, idx) => `
        <div class="search-result-item" data-search-idx="${idx}">
          <div>
            <strong>${escapeHTML(r.label)}</strong>
            <div class="help-text">${escapeHTML(r.sub)}</div>
          </div>
          <span class="badge badge-purple">${escapeHTML(r.type)}</span>
        </div>
      `).join('');
      dropdown.querySelectorAll('.search-result-item').forEach((el, idx) => {
        el.onclick = () => {
          dropdown.classList.add('hidden');
          document.getElementById('globalSearchInput').value = '';
          results[idx].action();
        };
      });
    }
    dropdown.classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     17. Event Wiring & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar Navigation
    document.getElementById('sidebarNav').addEventListener('click', e => {
      const btn = e.target.closest('.nav-item');
      if (btn && btn.dataset.module) switchModule(btn.dataset.module);
    });

    // Quick data-nav buttons
    document.addEventListener('click', e => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) switchModule(navBtn.dataset.nav);

      const viewHolderBtn = e.target.closest('[data-view-holder]');
      if (viewHolderBtn) switchModule('holder-detail', { holderId: viewHolderBtn.dataset.viewHolder });

      const issueForBtn = e.target.closest('[data-issue-for]');
      if (issueForBtn) {
        switchModule('issue-policy');
        document.getElementById('issHolderId').value = issueForBtn.dataset.issueFor;
      }

      const deleteHolderBtn = e.target.closest('[data-delete-holder]');
      if (deleteHolderBtn) {
        if (!hasPermission('delete')) {
          showToast('Access Restricted: Only Admin can delete policy holder records.', 'danger');
          return;
        }
        const hid = deleteHolderBtn.dataset.deleteHolder;
        const h = getHolder(hid);
        askConfirmation('Delete Policy Holder', `Remove ${h ? h.name : hid} and all associated policies?`, () => {
          state.policyHolders = state.policyHolders.filter(x => x.id !== hid);
          state.policies = state.policies.filter(x => x.holder_id !== hid);
          state.renewals = state.renewals.filter(x => x.holder_id !== hid);
          saveState();
          renderActiveModule();
          showToast('Policy holder record deleted.', 'success');
        });
      }

      const quickRemindBtn = e.target.closest('[data-quick-remind]');
      if (quickRemindBtn) sendRenewalReminder(quickRemindBtn.dataset.quickRemind);

      const quickCollectBtn = e.target.closest('[data-quick-collect]');
      if (quickCollectBtn) {
        switchModule('premium-collection');
        renderPremiumCollection(quickCollectBtn.dataset.quickCollect);
      }

      const viewReceiptBtn = e.target.closest('[data-view-receipt]');
      if (viewReceiptBtn) openReceiptModal(viewReceiptBtn.dataset.viewReceipt);

      const sendRemBtn = e.target.closest('[data-send-reminder]');
      if (sendRemBtn) sendRenewalReminder(sendRemBtn.dataset.sendReminder);

      const renewPolBtn = e.target.closest('[data-renew-policy]');
      if (renewPolBtn) processPolicyRenewal(renewPolBtn.dataset.renewPolicy);

      const claimStatusBtn = e.target.closest('[data-claim-status]');
      if (claimStatusBtn) {
        const [cid, nextSt] = claimStatusBtn.dataset.claimStatus.split(':');
        updateClaimStatus(cid, nextSt);
      }

      const jumpRenewal = e.target.closest('[data-jump-renewal]');
      if (jumpRenewal) {
        document.getElementById('alertsDropdown').classList.add('hidden');
        switchModule('renewal-management');
      }
    });

    // Sidebar Collapse & Mobile Drawer
    document.getElementById('sidebarCollapseBtn').onclick = () => {
      document.getElementById('sidebar').classList.toggle('collapsed');
    };
    document.getElementById('mobileMenuBtn').onclick = () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarBackdrop').classList.add('show');
    };
    document.getElementById('sidebarCloseBtn').onclick = () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarBackdrop').classList.remove('show');
    };
    document.getElementById('sidebarBackdrop').onclick = () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarBackdrop').classList.remove('show');
    };

    // Theme Toggle
    document.getElementById('themeToggleBtn').onclick = () => {
      const curr = document.documentElement.getAttribute('data-theme');
      applyTheme(curr === 'dark' ? 'light' : 'dark');
    };

    // Alerts Bell Dropdown
    document.getElementById('alertsBellBtn').onclick = e => {
      e.stopPropagation();
      document.getElementById('alertsDropdown').classList.toggle('hidden');
    };
    document.getElementById('viewAllRenewalsBtn').onclick = () => {
      document.getElementById('alertsDropdown').classList.add('hidden');
      switchModule('renewal-management');
    };

    // Global Search
    document.getElementById('globalSearchInput').addEventListener('input', e => handleGlobalSearch(e.target.value));
    document.addEventListener('click', e => {
      if (!e.target.closest('.global-search')) document.getElementById('globalSearchDropdown').classList.add('hidden');
      if (!e.target.closest('.dropdown-wrapper')) document.getElementById('alertsDropdown').classList.add('hidden');
    });

    // Auth Modal & Role Controls
    document.getElementById('switchRoleBtn').onclick = () => openAuthModal(false);
    document.getElementById('logoutBtn').onclick = () => {
      state.currentUser = null;
      saveState();
      updateGlobalIndicators();
      openAuthModal(true);
      showToast('Signed out of PolicyPro.', 'primary');
    };
    document.getElementById('closeAuthModalBtn').onclick = closeAuthModal;

    document.getElementById('tabLoginBtn').onclick = () => {
      document.getElementById('tabLoginBtn').classList.add('active');
      document.getElementById('tabRegisterBtn').classList.remove('active');
      document.getElementById('authLoginPanel').classList.remove('hidden');
      document.getElementById('authRegisterPanel').classList.add('hidden');
    };
    document.getElementById('tabRegisterBtn').onclick = () => {
      document.getElementById('tabRegisterBtn').classList.add('active');
      document.getElementById('tabLoginBtn').classList.remove('active');
      document.getElementById('authRegisterPanel').classList.remove('hidden');
      document.getElementById('authLoginPanel').classList.add('hidden');
    };

    document.querySelectorAll('.demo-role-btn').forEach(btn => {
      btn.onclick = () => loginWithRole(btn.dataset.role);
    });

    document.getElementById('loginForm').onsubmit = e => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const role = document.getElementById('loginRole').value;
      const found = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        state.currentUser = { id: found.id, name: found.name, email: found.email, role: found.role };
      } else {
        state.currentUser = { id: `USR-${Date.now()}`, name: email.split('@')[0] || 'User', email, role };
      }
      saveState();
      updateGlobalIndicators();
      document.getElementById('authModal').classList.add('hidden');
      showToast(`Welcome, ${state.currentUser.name} (${state.currentUser.role})`, 'success');
      renderActiveModule();
    };

    document.getElementById('registerUserForm').onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('newUserName').value.trim();
      const email = document.getElementById('newUserEmail').value.trim();
      const password = document.getElementById('newUserPassword').value;
      const role = document.getElementById('newUserRole').value;
      if (!name || !email || !password) {
        showToast('Please fill all registration fields.', 'warning');
        return;
      }
      const newUser = { id: `USR-${Date.now()}`, name, email, password, role };
      state.users.push(newUser);
      state.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
      saveState();
      updateGlobalIndicators();
      document.getElementById('authModal').classList.add('hidden');
      e.target.reset();
      showToast(`Account created! Signed in as ${name} (${role}).`, 'success');
    };

    // Forms & Filters
    document.getElementById('registerHolderForm').onsubmit = handleRegisterHolder;

    ['issPolicyType', 'issSumAssured', 'issTerm', 'issFrequency', 'issStartDate'].forEach(id => {
      document.getElementById(id).addEventListener('input', updatePolicyEstimate);
      document.getElementById(id).addEventListener('change', updatePolicyEstimate);
    });
    document.getElementById('issDocUpload').addEventListener('change', e => {
      const f = e.target.files[0];
      document.getElementById('issDocInfo').textContent = f ? `${f.name} (${Math.round(f.size / 1024)} KB)` : 'No file selected';
    });
    document.getElementById('issuePolicyForm').onsubmit = handleIssuePolicy;

    ['holderSearchInput', 'filterPolicyType', 'filterPolicyStatus', 'filterRegDate'].forEach(id => {
      document.getElementById(id).addEventListener('input', renderHolderListing);
      document.getElementById(id).addEventListener('change', renderHolderListing);
    });
    document.getElementById('clearHolderFiltersBtn').onclick = () => {
      document.getElementById('holderSearchInput').value = '';
      document.getElementById('filterPolicyType').value = '';
      document.getElementById('filterPolicyStatus').value = '';
      document.getElementById('filterRegDate').value = '';
      renderHolderListing();
    };

    document.getElementById('portfolioHolderSelect').onchange = e => {
      activePortfolioHolderId = e.target.value;
      renderPortfolioView();
    };

    document.getElementById('premPolicyId').onchange = e => {
      const pol = getPolicy(e.target.value);
      if (pol) document.getElementById('premAmount').value = pol.premium_amount;
    };
    document.getElementById('premiumCollectionForm').onsubmit = handleCollectPremium;

    document.getElementById('closeReceiptModalBtn').onclick = () => document.getElementById('receiptModal').classList.add('hidden');
    document.getElementById('downloadReceiptBtn').onclick = downloadCurrentReceipt;
    document.getElementById('printReceiptBtn').onclick = () => window.print();

    document.getElementById('claimDocUpload').addEventListener('change', e => {
      const f = e.target.files[0];
      document.getElementById('claimDocInfo').textContent = f ? `${f.name} (${Math.round(f.size / 1024)} KB)` : 'No file selected';
    });
    document.getElementById('fileClaimForm').onsubmit = handleFileClaim;

    document.getElementById('commForm').onsubmit = handleSendCommunication;
    document.getElementById('commSearchInput').addEventListener('input', renderCommunications);

    document.getElementById('reportTabs').addEventListener('click', e => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      activeReportTab = btn.dataset.report;
      renderReports();
    });
    document.getElementById('exportCsvBtn').onclick = exportReportCSV;
    document.getElementById('printReportBtn').onclick = () => window.print();

    document.getElementById('resetDemoBtn').onclick = () => {
      askConfirmation('Reset Demo Data', 'Restore all sample Indian insurance records to their initial state?', () => {
        state = createSeedData();
        saveState(state);
        renderActiveModule();
        showToast('Sample Indian insurance data restored.', 'success');
      });
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    updateGlobalIndicators();
    renderDashboard();
  });
})();
