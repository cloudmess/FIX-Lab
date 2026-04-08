/* ============================================================
   FIX Lab - Frontend Application
   ============================================================ */

// FIX message type definitions for the builder
const FIX_MSG_TYPES = {
  A: {
    name: 'Logon',
    fields: [
      { tag: 98, name: 'EncryptMethod', type: 'select', values: { 0: 'None (0)' }, default: '0', required: true },
      { tag: 108, name: 'HeartBtInt', type: 'number', placeholder: '30', required: true },
      { tag: 141, name: 'ResetSeqNumFlag', type: 'select', values: { Y: 'Yes', N: 'No' }, default: 'N' },
      { tag: 553, name: 'Username', type: 'text', placeholder: 'username' },
      { tag: 554, name: 'Password', type: 'password', placeholder: 'password' },
    ],
  },
  D: {
    name: 'NewOrderSingle',
    fields: [
      { tag: 11, name: 'ClOrdID', type: 'text', placeholder: 'ORD001', required: true },
      { tag: 55, name: 'Symbol', type: 'text', placeholder: 'EUR/USD', required: true },
      { tag: 54, name: 'Side', type: 'select', values: { 1: 'Buy', 2: 'Sell', 5: 'Sell Short' }, required: true },
      { tag: 60, name: 'TransactTime', type: 'text', placeholder: '20240315-10:30:00.000', required: true },
      { tag: 40, name: 'OrdType', type: 'select', values: { 1: 'Market', 2: 'Limit', 3: 'Stop', 4: 'Stop Limit' }, required: true },
      { tag: 38, name: 'OrderQty', type: 'number', placeholder: '1000000' },
      { tag: 44, name: 'Price', type: 'number', placeholder: '1.0850', step: '0.0001' },
      { tag: 59, name: 'TimeInForce', type: 'select', values: { 0: 'Day', 1: 'GTC', 3: 'IOC', 4: 'FOK', 6: 'GTD' } },
      { tag: 21, name: 'HandlInst', type: 'select', values: { 1: 'Automated-Private', 2: 'Automated-Public', 3: 'Manual' } },
      { tag: 15, name: 'Currency', type: 'text', placeholder: 'EUR' },
      { tag: 167, name: 'SecurityType', type: 'select', values: { CS: 'Common Stock', FXSPOT: 'FX Spot', FXFWD: 'FX Forward', FXSWAP: 'FX Swap', CORP: 'Corporate Bond' } },
      { tag: 63, name: 'SettlType', type: 'select', values: { 0: 'Regular', 1: 'Cash', 2: 'Next Day', 6: 'Future' } },
    ],
  },
  '8': {
    name: 'ExecutionReport',
    fields: [
      { tag: 37, name: 'OrderID', type: 'text', placeholder: 'ORD-00001', required: true },
      { tag: 11, name: 'ClOrdID', type: 'text', placeholder: 'ORD001' },
      { tag: 17, name: 'ExecID', type: 'text', placeholder: 'EXEC001', required: true },
      { tag: 150, name: 'ExecType', type: 'select', values: { 0: 'New', 1: 'Partial Fill', 2: 'Fill', 4: 'Canceled', 5: 'Replaced', 8: 'Rejected', F: 'Trade' }, required: true },
      { tag: 39, name: 'OrdStatus', type: 'select', values: { 0: 'New', 1: 'Partially Filled', 2: 'Filled', 4: 'Canceled', 8: 'Rejected', A: 'Pending New' }, required: true },
      { tag: 55, name: 'Symbol', type: 'text', placeholder: 'EUR/USD', required: true },
      { tag: 54, name: 'Side', type: 'select', values: { 1: 'Buy', 2: 'Sell', 5: 'Sell Short' }, required: true },
      { tag: 151, name: 'LeavesQty', type: 'number', placeholder: '0', required: true },
      { tag: 14, name: 'CumQty', type: 'number', placeholder: '1000000', required: true },
      { tag: 6, name: 'AvgPx', type: 'number', placeholder: '1.0850', step: '0.0001', required: true },
      { tag: 60, name: 'TransactTime', type: 'text', placeholder: '20240315-10:30:00.000' },
      { tag: 58, name: 'Text', type: 'text', placeholder: 'Optional message text' },
    ],
  },
  V: {
    name: 'MarketDataRequest',
    fields: [
      { tag: 262, name: 'MDReqID', type: 'text', placeholder: 'MDREQ001', required: true },
      { tag: 263, name: 'SubscriptionRequestType', type: 'select', values: { 0: 'Snapshot', 1: 'Snapshot + Updates', 2: 'Unsubscribe' }, required: true },
      { tag: 264, name: 'MarketDepth', type: 'number', placeholder: '1' },
      { tag: 55, name: 'Symbol', type: 'text', placeholder: 'EUR/USD', required: true },
      { tag: 269, name: 'MDEntryType', type: 'select', values: { 0: 'Bid', 1: 'Offer', 2: 'Trade', 4: 'Opening Price', 5: 'Closing Price' } },
    ],
  },
  '0': {
    name: 'Heartbeat',
    fields: [
      { tag: 112, name: 'TestReqID', type: 'text', placeholder: 'TEST001' },
    ],
  },
  '5': {
    name: 'Logout',
    fields: [
      { tag: 58, name: 'Text', type: 'text', placeholder: 'Logout reason' },
    ],
  },
  F: {
    name: 'OrderCancelRequest',
    fields: [
      { tag: 41, name: 'OrigClOrdID', type: 'text', placeholder: 'ORD001', required: true },
      { tag: 11, name: 'ClOrdID', type: 'text', placeholder: 'CXL001', required: true },
      { tag: 37, name: 'OrderID', type: 'text', placeholder: 'ORD-00001' },
      { tag: 55, name: 'Symbol', type: 'text', placeholder: 'EUR/USD', required: true },
      { tag: 54, name: 'Side', type: 'select', values: { 1: 'Buy', 2: 'Sell', 5: 'Sell Short' }, required: true },
      { tag: 60, name: 'TransactTime', type: 'text', placeholder: '20240315-10:30:00.000', required: true },
    ],
  },
};

const EXAMPLE_FIX =
  '8=FIX.4.4|9=176|35=D|49=SENDER|56=TARGET|34=1|52=20240315-10:30:00.000|11=ORD001|55=EUR/USD|54=1|60=20240315-10:30:00.000|40=2|38=1000000|44=1.0850|59=0|21=1|15=EUR|167=FXSPOT|63=0|10=123|';

const HEADER_TAGS = new Set([8, 9, 35, 49, 56, 34, 52, 10]);

const App = {
  tabs: new Map(),
  activeTab: 'welcome',
  _theme: 'dark',

  init() {
    this.initTheme();
    this.renderWelcome();
  },

  // ---- Theme ----

  initTheme() {
    const saved = localStorage.getItem('fixlab-theme');
    this._theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    this.applyTheme(this._theme);
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (!localStorage.getItem('fixlab-theme')) {
        this._theme = e.matches ? 'light' : 'dark';
        this.applyTheme(this._theme);
      }
    });
  },

  cycleTheme() {
    this._theme = this._theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('fixlab-theme', this._theme);
    this.applyTheme(this._theme);
  },

  applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('.ref-frame').forEach(iframe => {
      try { if (iframe.contentDocument) iframe.contentDocument.documentElement.dataset.theme = theme; } catch {}
    });
  },

  // ---- Welcome Page ----

  renderWelcome() {
    document.getElementById('welcome-content').innerHTML = `
      <div class="welcome-hero">
        <svg class="welcome-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
        <h2>FIX Lab</h2>
        <p class="welcome-subtitle">FIX Protocol Training Environment</p>
        <div class="welcome-actions">
          <button class="btn btn-success" onclick="App.openStudyGuide()">Study Guide</button>
          <button class="btn btn-outline" onclick="App.openReference('syllabus', 'Syllabus', '/static/syllabus.html')">Syllabus</button>
          <button class="btn btn-outline" onclick="App.openReference('fix-ref', 'FIX Reference', '/static/fix-reference.html')">FIX Reference</button>
          <button class="btn btn-outline" onclick="App.openParser()">Message Parser</button>
        </div>
      </div>
      <div class="welcome-cards">
        <div class="welcome-card" onclick="App.openStudyGuide()">
          <div class="welcome-card-icon" style="color:var(--accent)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>
          </div>
          <h3>Study Guide</h3>
          <p>Comprehensive FIX protocol theory across 6 modules</p>
        </div>
        <div class="welcome-card" onclick="App.openReference('fix-ref', 'FIX Reference', '/static/fix-reference.html')">
          <div class="welcome-card-icon" style="color:var(--yellow)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
          </div>
          <h3>FIX Reference</h3>
          <p>Message types, tags, and field values reference</p>
        </div>
        <div class="welcome-card" onclick="App.openParser()">
          <div class="welcome-card-icon" style="color:var(--green)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </div>
          <h3>Message Parser</h3>
          <p>Parse and validate FIX messages interactively</p>
        </div>
        <div class="welcome-card" onclick="App.openBuilder()">
          <div class="welcome-card-icon" style="color:var(--orange)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
          <h3>Message Builder</h3>
          <p>Construct FIX messages with guided field entry</p>
        </div>
      </div>`;
  },

  // ---- Tab Management ----

  addTab(id, label, closeable = true) {
    const tabBar = document.getElementById('tab-bar');
    const panels = document.getElementById('panels');

    // If tab already exists, just switch to it
    if (this.tabs.has(id)) {
      this.switchTab(id);
      return false; // signals "already existed"
    }

    // Create tab button
    const tab = document.createElement('div');
    tab.className = 'tab';
    tab.dataset.tab = id;
    tab.innerHTML = `${label}${closeable ? `<span class="tab-close" onclick="event.stopPropagation();App.closeTab('${id}')">&times;</span>` : ''}`;
    tab.onclick = () => this.switchTab(id);
    tabBar.appendChild(tab);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'panel';
    panel.id = `panel-${id}`;
    panels.appendChild(panel);

    this.tabs.set(id, { label });
    this.switchTab(id);
    return true; // signals "newly created"
  },

  switchTab(id) {
    // Deactivate all
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));

    // Activate target
    const tab = document.querySelector(`.tab[data-tab="${id}"]`);
    const panel = document.getElementById(`panel-${id}`);
    if (tab) tab.classList.add('active');
    if (panel) panel.classList.add('active');

    this.activeTab = id;

    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navMap = { welcome: 'welcome', 'study-guide': 'study-guide', syllabus: 'syllabus', 'fix-ref': 'fix-ref', parser: 'parser', builder: 'builder' };
    const navKey = navMap[id] || id;
    const navItem = document.querySelector(`.nav-item[data-nav="${navKey}"]`);
    if (navItem) navItem.classList.add('active');
  },

  closeTab(id) {
    const tab = document.querySelector(`.tab[data-tab="${id}"]`);
    const panel = document.getElementById(`panel-${id}`);
    if (tab) tab.remove();
    if (panel) panel.remove();
    this.tabs.delete(id);

    // Switch to welcome or last tab
    if (this.activeTab === id) {
      const remaining = document.querySelector('.tab');
      if (remaining) this.switchTab(remaining.dataset.tab);
      else this.switchTab('welcome');
    }
  },

  // ---- Reference Pages (iframes) ----

  openReference(id, title, url) {
    const isNew = this.addTab(id, title);
    if (!isNew) return; // already open, switchTab was called

    const panel = document.getElementById(`panel-${id}`);
    const iframe = document.createElement('iframe');
    iframe.className = 'ref-frame';
    iframe.src = url;
    iframe.onload = () => {
      try {
        if (iframe.contentDocument)
          iframe.contentDocument.documentElement.dataset.theme = this._theme;
      } catch {}
    };
    panel.appendChild(iframe);
  },

  openStudyGuide() {
    this.openReference('study-guide', 'Study Guide', '/static/study-guide.html');
  },

  // ---- Message Parser ----

  openParser() {
    const isNew = this.addTab('parser', 'Message Parser');
    if (!isNew) return;

    const panel = document.getElementById('panel-parser');
    panel.innerHTML = `
      <div class="fix-parser">
        <div class="fix-parser-input">
          <div class="fix-tool-header">
            <div>
              <h2>FIX Message Parser</h2>
              <p class="fix-tool-subtitle">Paste a raw FIX message below to parse and validate it</p>
            </div>
            <div class="btn-group">
              <button class="btn btn-success" onclick="App.parseMessage()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                Parse
              </button>
              <button class="btn btn-outline" onclick="App.validateMessage()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="20 6 9 17 4 12"/></svg>
                Validate
              </button>
              <button class="btn btn-ghost" onclick="App.loadExample()">Example</button>
              <button class="btn btn-ghost" onclick="App.clearParser()">Clear</button>
            </div>
          </div>
          <textarea
            id="fix-input"
            class="fix-textarea"
            spellcheck="false"
            placeholder="Paste FIX message here — supports SOH (\\x01), pipe (|) or caret (^) delimiters&#10;&#10;Example:&#10;8=FIX.4.4|9=176|35=D|49=SENDER|56=TARGET|34=1|52=20240315-10:30:00.000|11=ORD001|55=EUR/USD|54=1|60=20240315-10:30:00.000|40=2|38=1000000|44=1.0850|59=0|21=1|15=EUR|167=FXSPOT|63=0|10=123|"
          ></textarea>
        </div>
        <div class="fix-results" id="fix-results">
          <div class="fix-results-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="color:var(--text-dim);opacity:0.4"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            <p>Parse a message to see results</p>
          </div>
        </div>
      </div>`;
  },

  loadExample() {
    const ta = document.getElementById('fix-input');
    if (ta) ta.value = EXAMPLE_FIX;
  },

  clearParser() {
    const ta = document.getElementById('fix-input');
    const results = document.getElementById('fix-results');
    if (ta) ta.value = '';
    if (results) results.innerHTML = `
      <div class="fix-results-placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="color:var(--text-dim);opacity:0.4"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <p>Parse a message to see results</p>
      </div>`;
  },

  async parseMessage() {
    const ta = document.getElementById('fix-input');
    if (!ta) return;
    const raw = ta.value.trim();
    if (!raw) { this.toast('Paste a FIX message first', 'error'); return; }

    const results = document.getElementById('fix-results');
    results.innerHTML = '<div class="fix-loading">Parsing...</div>';

    try {
      const resp = await fetch('/api/fix/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: raw }),
      });
      const data = await resp.json();

      if (data.status === 'error') {
        results.innerHTML = `<div class="fix-error-msg">${data.message}</div>`;
        return;
      }

      const msgTypeBadge = data.msg_type_name
        ? `<span class="fix-badge fix-badge-type">${data.msg_type_name} (35=${data.msg_type})</span>`
        : '';

      const rows = data.fields.map(f => {
        const isHeader = HEADER_TAGS.has(f.tag);
        const classes = [isHeader ? 'header-tag' : '', f.required ? 'required' : ''].filter(Boolean).join(' ');
        const meaning = f.meaning ? `<span class="fix-meaning">${f.meaning}</span>` : '';
        return `<tr class="${classes}">
          <td class="fix-tag-num">${f.tag}</td>
          <td class="fix-tag-name">${f.name}</td>
          <td class="fix-tag-value">${escapeHtml(f.value)}</td>
          <td class="fix-tag-meaning">${meaning}</td>
          <td class="fix-tag-type">${f.type}</td>
        </tr>`;
      }).join('');

      results.innerHTML = `
        <div class="fix-results-header">
          <span class="fix-field-count">${data.field_count} fields</span>
          ${msgTypeBadge}
        </div>
        <div class="fix-table-wrap">
          <table class="fix-field-table">
            <thead>
              <tr>
                <th>Tag</th>
                <th>Name</th>
                <th>Value</th>
                <th>Meaning</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="fix-legend">
          <span class="legend-item header-tag-sample">Header tag</span>
          <span class="legend-item required-sample">Required field</span>
        </div>`;
    } catch (e) {
      results.innerHTML = `<div class="fix-error-msg">Request failed: ${e.message}</div>`;
    }
  },

  async validateMessage() {
    const ta = document.getElementById('fix-input');
    if (!ta) return;
    const raw = ta.value.trim();
    if (!raw) { this.toast('Paste a FIX message first', 'error'); return; }

    // Run parse + validate in parallel
    await this.parseMessage();

    try {
      const resp = await fetch('/api/fix/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: raw }),
      });
      const data = await resp.json();

      const results = document.getElementById('fix-results');
      if (!results) return;

      // Append validation block after existing results
      const existing = results.querySelector('.fix-validation');
      if (existing) existing.remove();

      let html = '<div class="fix-validation">';
      if (data.valid) {
        html += `<div class="fix-validation-ok">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>
          Message is structurally valid
        </div>`;
      }
      if (data.errors && data.errors.length) {
        data.errors.forEach(e => {
          html += `<div class="fix-validation-row error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            ${escapeHtml(e)}
          </div>`;
        });
      }
      if (data.warnings && data.warnings.length) {
        data.warnings.forEach(w => {
          html += `<div class="fix-validation-row warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            ${escapeHtml(w)}
          </div>`;
        });
      }
      html += '</div>';

      const tableWrap = results.querySelector('.fix-table-wrap');
      if (tableWrap) tableWrap.insertAdjacentHTML('afterend', html);
      else results.insertAdjacentHTML('beforeend', html);
    } catch (e) {
      this.toast(`Validation error: ${e.message}`, 'error');
    }
  },

  // ---- Message Builder ----

  openBuilder() {
    const isNew = this.addTab('builder', 'Message Builder');
    if (!isNew) return;

    const panel = document.getElementById('panel-builder');
    panel.innerHTML = `
      <div class="fix-builder">
        <div class="fix-builder-form">
          <div class="fix-tool-header">
            <div>
              <h2>FIX Message Builder</h2>
              <p class="fix-tool-subtitle">Select a message type and fill in the fields</p>
            </div>
            <div class="btn-group">
              <button class="btn btn-success" onclick="App.buildMessage()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                Build Message
              </button>
              <button class="btn btn-ghost" onclick="App.resetBuilder()">Reset</button>
            </div>
          </div>

          <div class="fix-form-section">
            <label class="fix-label">Message Type</label>
            <select id="builder-msg-type" class="fix-select" onchange="App.updateBuilderFields()">
              ${Object.entries(FIX_MSG_TYPES).map(([k, v]) =>
                `<option value="${k}">35=${k} — ${v.name}</option>`
              ).join('')}
            </select>
          </div>

          <div class="fix-form-section">
            <div class="fix-form-section-title">Header Fields</div>
            <div class="fix-field-grid">
              <div class="fix-field-row">
                <label class="fix-label">BeginString <span class="fix-tag-badge">8</span></label>
                <input type="text" id="builder-f-8" class="fix-input" value="FIX.4.4" readonly>
              </div>
              <div class="fix-field-row">
                <label class="fix-label">SenderCompID <span class="fix-tag-badge">49</span></label>
                <input type="text" id="builder-f-49" class="fix-input" placeholder="SENDER">
              </div>
              <div class="fix-field-row">
                <label class="fix-label">TargetCompID <span class="fix-tag-badge">56</span></label>
                <input type="text" id="builder-f-56" class="fix-input" placeholder="TARGET">
              </div>
              <div class="fix-field-row">
                <label class="fix-label">MsgSeqNum <span class="fix-tag-badge">34</span></label>
                <input type="number" id="builder-f-34" class="fix-input" value="1" min="1">
              </div>
              <div class="fix-field-row">
                <label class="fix-label">SendingTime <span class="fix-tag-badge">52</span></label>
                <input type="text" id="builder-f-52" class="fix-input" placeholder="20240315-10:30:00.000">
              </div>
            </div>
          </div>

          <div class="fix-form-section" id="builder-body-fields">
            <!-- Populated by updateBuilderFields() -->
          </div>
        </div>

        <div class="fix-builder-output">
          <div class="fix-output-header">
            <span class="fix-output-label">Output</span>
            <button class="btn btn-ghost btn-sm" id="copy-btn" onclick="App.copyOutput()" style="display:none">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
              Copy
            </button>
          </div>
          <div class="fix-output" id="fix-output">
            <div class="fix-results-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="color:var(--text-dim);opacity:0.4"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
              <p>Built message will appear here</p>
            </div>
          </div>
        </div>
      </div>`;

    // Populate fields for default message type
    this.updateBuilderFields();
    // Pre-fill SendingTime with current UTC
    const tsInput = document.getElementById('builder-f-52');
    if (tsInput) tsInput.value = this._nowFIXTimestamp();
  },

  _nowFIXTimestamp() {
    const d = new Date();
    const pad = (n, l = 2) => String(n).padStart(l, '0');
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}-` +
      `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}.` +
      `${pad(d.getUTCMilliseconds(), 3)}`;
  },

  updateBuilderFields() {
    const sel = document.getElementById('builder-msg-type');
    if (!sel) return;
    const msgType = sel.value;
    const def = FIX_MSG_TYPES[msgType];
    if (!def) return;

    const container = document.getElementById('builder-body-fields');
    if (!container) return;

    let html = `<div class="fix-form-section-title">${def.name} Fields</div><div class="fix-field-grid">`;
    def.fields.forEach(f => {
      const req = f.required ? '<span class="fix-required-star">*</span>' : '';
      html += `<div class="fix-field-row">
        <label class="fix-label">${f.name} <span class="fix-tag-badge">${f.tag}</span>${req}</label>`;

      if (f.type === 'select') {
        const opts = Object.entries(f.values).map(([v, l]) =>
          `<option value="${v}"${f.default === v ? ' selected' : ''}>${l} (${v})</option>`
        ).join('');
        html += `<select id="builder-f-${f.tag}" class="fix-select"><option value="">— select —</option>${opts}</select>`;
      } else {
        const extra = f.step ? `step="${f.step}"` : '';
        html += `<input type="${f.type}" id="builder-f-${f.tag}" class="fix-input" placeholder="${f.placeholder || ''}" ${extra}>`;
      }
      html += '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
  },

  async buildMessage() {
    const sel = document.getElementById('builder-msg-type');
    if (!sel) return;
    const msgType = sel.value;
    const def = FIX_MSG_TYPES[msgType];
    if (!def) return;

    // Collect header fields
    const fields = {};
    [8, 49, 56, 34, 52].forEach(tag => {
      const el = document.getElementById(`builder-f-${tag}`);
      if (el && el.value.trim()) fields[String(tag)] = el.value.trim();
    });

    // Collect body fields
    def.fields.forEach(f => {
      const el = document.getElementById(`builder-f-${f.tag}`);
      if (el && el.value.trim()) fields[String(f.tag)] = el.value.trim();
    });

    const output = document.getElementById('fix-output');
    output.innerHTML = '<div class="fix-loading">Building...</div>';

    try {
      const resp = await fetch('/api/fix/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ msg_type: msgType, fields }),
      });
      const data = await resp.json();

      if (data.status === 'error') {
        output.innerHTML = `<div class="fix-error-msg">${data.message || 'Build failed'}</div>`;
        return;
      }

      const displayMsg = data.display || data.message;
      const parts = displayMsg.split('|').filter(Boolean);
      const highlighted = parts.map(p => {
        const eq = p.indexOf('=');
        if (eq === -1) return escapeHtml(p);
        const tagStr = p.substring(0, eq);
        const val = p.substring(eq + 1);
        const tagNum = parseInt(tagStr);
        const cls = HEADER_TAGS.has(tagNum) ? 'fix-out-header' : 'fix-out-body';
        return `<span class="${cls}">${escapeHtml(tagStr)}=</span><span class="fix-out-value">${escapeHtml(val)}</span>`;
      }).join('<span class="fix-out-sep">|</span>');

      output.innerHTML = `
        <div class="fix-output-meta">
          <span class="fix-badge fix-badge-type">${data.msg_type_name} (35=${data.msg_type})</span>
          <span class="fix-field-count">BodyLength: ${data.body_length}</span>
          <span class="fix-field-count">CheckSum: ${data.checksum}</span>
        </div>
        <div class="fix-output-msg">${highlighted}<span class="fix-out-sep">|</span></div>
        <div class="fix-output-raw-wrap">
          <span class="fix-output-raw-label">Raw (SOH-delimited)</span>
          <code class="fix-output-raw" id="fix-output-raw">${escapeHtml(data.message)}</code>
        </div>`;

      document.getElementById('copy-btn').style.display = '';
      this.toast('Message built', 'success');
    } catch (e) {
      output.innerHTML = `<div class="fix-error-msg">Request failed: ${e.message}</div>`;
    }
  },

  async copyOutput() {
    const raw = document.getElementById('fix-output-raw');
    if (!raw) return;
    try {
      await navigator.clipboard.writeText(raw.textContent);
      this.toast('Copied to clipboard', 'success');
    } catch {
      this.toast('Copy failed', 'error');
    }
  },

  resetBuilder() {
    const sel = document.getElementById('builder-msg-type');
    if (sel) { sel.selectedIndex = 0; this.updateBuilderFields(); }
    [49, 56, 34].forEach(t => {
      const el = document.getElementById(`builder-f-${t}`);
      if (el) el.value = '';
    });
    const seqEl = document.getElementById('builder-f-34');
    if (seqEl) seqEl.value = '1';
    const tsEl = document.getElementById('builder-f-52');
    if (tsEl) tsEl.value = this._nowFIXTimestamp();
    const output = document.getElementById('fix-output');
    if (output) output.innerHTML = `
      <div class="fix-results-placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="color:var(--text-dim);opacity:0.4"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
        <p>Built message will appear here</p>
      </div>`;
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) copyBtn.style.display = 'none';
  },

  // ---- Toast ----

  toast(msg, type = 'info') {
    const container = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = `toast${type !== 'info' ? ' ' + type : ''}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  },
};

// ---- Utility ----
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---- Boot ----
document.addEventListener('DOMContentLoaded', () => App.init());
