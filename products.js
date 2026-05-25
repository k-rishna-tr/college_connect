/* ==========================================
   COLLEGECONNECT CSS DESIGN SYSTEM
   ========================================== */

/* Custom Variables */
:root {
    --bg-main: #0b0f19;
    --bg-card: #121826;
    --bg-input: #1a2236;
    --bg-sidebar: #0e1320;
    
    --border-color: rgba(255, 255, 255, 0.08);
    --border-hover: rgba(99, 102, 241, 0.3);
    
    --color-text-primary: #f3f4f6;
    --color-text-secondary: #9ca3af;
    --color-text-muted: #6b7280;
    
    /* Semantic Colors */
    --primary: #6366f1; /* Indigo */
    --primary-hover: #4f46e5;
    --secondary: #4b5563;
    --secondary-hover: #374151;
    
    --success: #10b981; /* Emerald */
    --warning: #f59e0b; /* Amber */
    --danger: #ef4444; /* Rose */
    --info: #06b6d4; /* Cyan */
    
    /* Gradients */
    --gradient-primary: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
    --gradient-success: linear-gradient(135deg, #10b981 0%, #059669 100%);
    --gradient-warning: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    --gradient-danger: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    --gradient-glass: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
    
    /* Layout */
    --sidebar-width: 280px;
    --header-height: 80px;
    --transition-speed: 0.3s;
    --transition-curve: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Light Theme Variables */
body.light-theme {
    --bg-main: #f8fafc;
    --bg-card: #ffffff;
    --bg-input: #f1f5f9;
    --bg-sidebar: #0f172a; /* Keep dark sidebar for contrast */
    
    --border-color: rgba(0, 0, 0, 0.06);
    --border-hover: rgba(99, 102, 241, 0.3);
    
    --color-text-primary: #0f172a;
    --color-text-secondary: #475569;
    --color-text-muted: #94a3b8;
    
    --gradient-glass: linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.4) 100%);
}

/* Reset & Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
}

body {
    background-color: var(--bg-main);
    color: var(--color-text-primary);
    min-height: 100vh;
    display: flex;
    overflow-x: hidden;
    transition: background-color var(--transition-speed) var(--transition-curve), 
                color var(--transition-speed) var(--transition-curve);
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Outfit', sans-serif;
    font-weight: 700;
    letter-spacing: -0.02em;
}

button, input, select, textarea {
    font-family: inherit;
    color: inherit;
}

/* Layout Containers */
.app-container {
    display: flex;
    width: 100%;
    min-height: 100vh;
}

/* Sidebar Styling */
.sidebar {
    width: var(--sidebar-width);
    background-color: var(--bg-sidebar);
    border-right: 1px solid var(--border-color);
    display: flex;
    flex-direction: column;
    padding: 2rem 1.5rem;
    position: fixed;
    height: 100vh;
    z-index: 100;
}

.brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
}

.logo-icon {
    font-size: 2rem;
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.logo-text {
    font-family: 'Outfit', sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    color: #ffffff;
}

.logo-text span {
    color: var(--primary);
}

/* User Profile Card inside Sidebar */
.user-profile-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 14px;
    padding: 1rem;
    margin-bottom: 2rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
}

.avatar-container {
    position: relative;
}

.avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    object-fit: cover;
    border: 2px solid var(--primary);
}

.status-indicator {
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid var(--bg-sidebar);
}

.status-indicator.online {
    background-color: var(--success);
}

.user-details h4 {
    font-size: 0.95rem;
    font-weight: 600;
    color: #ffffff;
}

.user-details p {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    margin-bottom: 0.25rem;
}

.badge {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.badge.verified {
    background-color: rgba(16, 185, 129, 0.15);
    color: var(--success);
    border: 1px solid rgba(16, 185, 129, 0.25);
}

.badge.pending {
    background-color: rgba(245, 158, 11, 0.15);
    color: var(--warning);
    border: 1px solid rgba(245, 158, 11, 0.25);
}

/* Nav Menu */
.nav-menu {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex-grow: 1;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.85rem 1rem;
    background: transparent;
    border: none;
    border-radius: 10px;
    text-align: left;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.95rem;
    color: var(--color-text-secondary);
    transition: all var(--transition-speed) var(--transition-curve);
    width: 100%;
}

.nav-item:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
}

.nav-item.active {
    background: var(--gradient-primary);
    color: #ffffff;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.35);
}

.sidebar-footer {
    padding-top: 1rem;
    border-top: 1px solid var(--border-color);
}

.connection-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: var(--color-text-muted);
}

.connection-status i {
    color: var(--success);
}

/* Main Content Layout */
.main-content {
    margin-left: var(--sidebar-width);
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

/* Header / Top Bar */
.top-bar {
    height: var(--header-height);
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border-color);
    background-color: rgba(11, 15, 25, 0.8);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 90;
    transition: background-color var(--transition-speed) var(--transition-curve);
}

body.light-theme .top-bar {
    background-color: rgba(248, 250, 252, 0.8);
}

.search-bar-container {
    position: relative;
    width: 320px;
}

.search-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-text-muted);
}

.search-bar-container input {
    width: 100%;
    background-color: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    padding: 0.65rem 1rem 0.65rem 2.5rem;
    font-size: 0.9rem;
    transition: border var(--transition-speed), box-shadow var(--transition-speed);
}

.search-bar-container input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.action-btn {
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    transition: all var(--transition-speed);
}

.action-btn:hover {
    border-color: var(--primary);
    background-color: rgba(99, 102, 241, 0.05);
}

.badge-dot {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 8px;
    height: 8px;
    background-color: var(--danger);
    border-radius: 50%;
}

.divider {
    width: 1px;
    height: 24px;
    background-color: var(--border-color);
}

.college-tag {
    background-color: rgba(99, 102, 241, 0.1);
    color: var(--primary);
    padding: 0.5rem 1rem;
    border-radius: 10px;
    font-size: 0.85rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border: 1px solid rgba(99, 102, 241, 0.2);
}

/* Viewport Content */
.view-container {
    padding: 2rem;
    flex-grow: 1;
}

.tab-view {
    display: none;
    animation: fadeIn 0.4s var(--transition-curve);
}

.tab-view.active {
    display: block;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Section Title Bar */
.section-title-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
}

.section-title-bar h1 {
    font-size: 2rem;
    margin-bottom: 0.25rem;
}

.section-title-bar p {
    color: var(--color-text-secondary);
    font-size: 0.95rem;
}

/* Buttons */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    transition: all var(--transition-speed) var(--transition-curve);
    border: none;
}

.btn-primary {
    background: var(--gradient-primary);
    color: #ffffff;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
    background-color: var(--secondary);
    color: #ffffff;
}

.btn-secondary:hover {
    background-color: var(--secondary-hover);
    transform: translateY(-2px);
}

.btn-text-link {
    background: none;
    border: none;
    color: var(--primary);
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: color var(--transition-speed);
}

.btn-text-link:hover {
    color: var(--primary-hover);
}

.btn-block {
    width: 100%;
}

/* CARD COMPONENTS */
.card {
    background: var(--gradient-glass);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1.5rem;
    transition: all var(--transition-speed) var(--transition-curve);
}

.card:hover {
    border-color: var(--border-hover);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

/* Hero Card (Dashboard) */
.dashboard-hero {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.05) 100%);
    border: 1px solid rgba(99, 102, 241, 0.2);
    border-radius: 20px;
    padding: 2.5rem;
    margin-bottom: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.hero-text h1 {
    font-size: 2.25rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(to right, #ffffff, #a855f7);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

body.light-theme .hero-text h1 {
    background: linear-gradient(to right, #0f172a, #6366f1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.hero-text p {
    color: var(--color-text-secondary);
    font-size: 1.1rem;
    max-width: 600px;
}

.hero-actions {
    display: flex;
    gap: 1rem;
}

/* Metrics Grid */
.metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.metric-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1.25rem;
    transition: all var(--transition-speed);
}

.metric-card:hover {
    transform: translateY(-3px);
    border-color: var(--border-hover);
}

.metric-icon {
    width: 54px;
    height: 54px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
}

.metric-icon.bg-indigo {
    background-color: rgba(99, 102, 241, 0.1);
    color: var(--primary);
}

.metric-icon.bg-emerald {
    background-color: rgba(16, 185, 129, 0.1);
    color: var(--success);
}

.metric-icon.bg-amber {
    background-color: rgba(245, 158, 11, 0.1);
    color: var(--warning);
}

.metric-data h3 {
    font-size: 1.5rem;
    font-weight: 700;
}

.metric-data p {
    color: var(--color-text-secondary);
    font-size: 0.85rem;
}

/* Dashboard Panels Layout */
.dashboard-panels {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
}

.panel-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1.5rem;
}

.panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.25rem;
}

.panel-header h2 {
    font-size: 1.25rem;
}

.panel-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

/* Panel List Items */
.panel-item {
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: border var(--transition-speed);
}

.panel-item:hover {
    border-color: var(--primary);
}

.panel-item-info {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
}

.panel-item-title {
    font-weight: 600;
    font-size: 0.95rem;
}

.panel-item-subtitle {
    font-size: 0.78rem;
    color: var(--color-text-muted);
}

.panel-item-action {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

/* RENTAL VIEW PRODUCTS GRID */
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
}

.product-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 100%;
    transition: all var(--transition-speed) var(--transition-curve);
}

.product-card:hover {
    transform: translateY(-4px);
    border-color: var(--primary);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.product-image-container {
    height: 180px;
    background-color: var(--bg-input);
    position: relative;
}

.product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.product-category-badge {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background-color: rgba(11, 15, 25, 0.7);
    backdrop-filter: blur(8px);
    color: #ffffff;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.product-price-badge {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    background-color: var(--primary);
    color: #ffffff;
    padding: 0.4rem 0.8rem;
    border-radius: 10px;
    font-size: 0.9rem;
    font-weight: 700;
}

.product-details-body {
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex-grow: 1;
}

.product-details-body h3 {
    font-size: 1.15rem;
    font-weight: 600;
}

.product-desc {
    color: var(--color-text-secondary);
    font-size: 0.85rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 38px;
}

.product-owner {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    color: var(--color-text-muted);
    border-top: 1px solid var(--border-color);
    padding-top: 0.75rem;
    margin-top: 0.5rem;
}

.owner-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
}

.product-card-footer {
    padding: 1.25rem;
    background-color: rgba(255, 255, 255, 0.01);
    border-top: 1px solid var(--border-color);
}

/* Category Chips Filter Bar */
.filters-row {
    margin-bottom: 1.5rem;
}

.category-chips {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
}

.chip {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    padding: 0.5rem 1.25rem;
    border-radius: 30px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-speed);
    white-space: nowrap;
}

.chip:hover {
    border-color: var(--primary);
    background-color: rgba(99, 102, 241, 0.05);
}

.chip.active {
    background-color: var(--primary);
    border-color: var(--primary);
    color: #ffffff;
}

/* RIDES CONTAINER */
.rides-container {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    overflow: hidden;
}

.rides-header-card {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
    background-color: rgba(255, 255, 255, 0.01);
}

.rides-list {
    display: flex;
    flex-direction: column;
}

.ride-row {
    display: grid;
    grid-template-columns: 2fr 2fr 1.5fr 1fr 1fr 1fr;
    align-items: center;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
    transition: background-color var(--transition-speed);
}

.ride-row:last-child {
    border-bottom: none;
}

.ride-row:hover {
    background-color: rgba(255, 255, 255, 0.02);
}

.ride-route {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-weight: 600;
}

.route-arrow {
    color: var(--primary);
}

.ride-time {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
}

.ride-seats {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.85rem;
}

.ride-price {
    font-weight: 700;
    font-size: 1.1rem;
    color: var(--success);
}

/* VERIFICATION PANEL */
.verification-wrapper {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;
}

.verification-status-panel {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.subtitle {
    color: var(--color-text-secondary);
    font-size: 0.95rem;
    margin-top: -0.5rem;
}

.verification-status-display {
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.status-icon-wrapper {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
}

.status-icon-wrapper.approved {
    background-color: rgba(16, 185, 129, 0.1);
    color: var(--success);
}

.status-icon-wrapper.pending {
    background-color: rgba(245, 158, 11, 0.1);
    color: var(--warning);
}

.status-info h3 {
    font-size: 1.15rem;
    margin-bottom: 0.25rem;
}

.status-info p {
    font-size: 0.88rem;
    color: var(--color-text-secondary);
}

.file-upload-card {
    border: 2px dashed var(--border-color);
    border-radius: 12px;
    padding: 2rem;
    text-align: center;
    cursor: pointer;
    position: relative;
    transition: border-color var(--transition-speed);
}

.file-upload-card:hover {
    border-color: var(--primary);
}

.file-upload-card input[type="file"] {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
}

.upload-icon {
    font-size: 2.25rem;
    color: var(--color-text-muted);
    margin-bottom: 1rem;
}

.file-upload-card h4 {
    font-size: 1rem;
    margin-bottom: 0.25rem;
}

.file-upload-card p {
    font-size: 0.78rem;
    color: var(--color-text-muted);
    margin-bottom: 1rem;
}

.file-preview-name {
    font-size: 0.8rem;
    background-color: rgba(255, 255, 255, 0.05);
    padding: 0.35rem 0.75rem;
    border-radius: 6px;
    display: inline-block;
    color: var(--color-text-secondary);
}

.info-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1.5rem;
    height: fit-content;
}

.info-card h3 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
}

.info-card ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.info-card li {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
    line-height: 1.4;
}

/* ADMIN PANEL */
.admin-card {
    margin-top: 1rem;
}

.table-responsive {
    overflow-x: auto;
    width: 100%;
    margin-top: 1rem;
}

.admin-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.admin-table th, .admin-table td {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
    font-size: 0.88rem;
}

.admin-table th {
    font-weight: 600;
    color: var(--color-text-muted);
    text-transform: uppercase;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
}

.admin-pill {
    background-color: rgba(6, 182, 212, 0.1);
    color: var(--info);
    border: 1px solid rgba(6, 182, 212, 0.2);
}

/* MODAL WINDOWS */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(11, 15, 25, 0.85);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--transition-speed) var(--transition-curve);
}

.modal.active {
    opacity: 1;
    pointer-events: auto;
}

.modal-content {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    width: 520px;
    max-width: 90%;
    padding: 2rem;
    transform: translateY(20px);
    transition: transform var(--transition-speed) var(--transition-curve);
}

.modal.active .modal-content {
    transform: translateY(0);
}

.modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
}

.modal-header h2 {
    font-size: 1.35rem;
}

.modal-close {
    background: none;
    border: none;
    font-size: 1.75rem;
    cursor: pointer;
    color: var(--color-text-muted);
    transition: color var(--transition-speed);
}

.modal-close:hover {
    color: #ffffff;
}

/* Form Controls */
.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.25rem;
}

.form-group label {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-text-secondary);
}

.form-group input, .form-group select, .form-group textarea {
    background-color: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    padding: 0.75rem;
    font-size: 0.9rem;
    transition: border var(--transition-speed);
    width: 100%;
}

.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
    outline: none;
    border-color: var(--primary);
}

.form-row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-row-3 {
    display: grid;
    grid-template-columns: 2fr 1fr 1.2fr;
    gap: 1rem;
}

.price-input-group {
    display: flex;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    overflow: hidden;
}

.price-input-group input {
    border: none;
    border-radius: 0;
}

.price-input-group select {
    border: none;
    border-radius: 0;
    width: 100px;
    background-color: var(--bg-input);
    border-left: 1px solid var(--border-color);
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 1.5rem;
}

/* Booking Summary Card */
.booking-summary-card {
    background-color: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1rem;
    margin-top: 1.25rem;
}

.summary-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
}

.summary-line strong {
    font-size: 1.2rem;
    color: var(--success);
}

.escrow-notice {
    font-size: 0.75rem;
    color: var(--color-text-muted);
}

.booking-item-details {
    margin-bottom: 1.25rem;
}

/* Toast System */
.toast-container {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    z-index: 2000;
}

.toast {
    background-color: var(--bg-card);
    border-left: 4px solid var(--primary);
    border-top: 1px solid var(--border-color);
    border-right: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    gap: 0.8rem;
    animation: slideIn 0.3s var(--transition-curve);
    color: var(--color-text-primary);
}

@keyframes slideIn {
    from { transform: translateX(100px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

.toast.success { border-left-color: var(--success); }
.toast.warning { border-left-color: var(--warning); }
.toast.danger { border-left-color: var(--danger); }

/* Responsive adjustments */
@media (max-width: 1024px) {
    .dashboard-panels {
        grid-template-columns: 1fr;
    }
    .verification-wrapper {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .sidebar {
        display: none; /* In production a mobile menu toggler would be here */
    }
    .main-content {
        margin-left: 0;
    }
    .dashboard-hero {
        flex-direction: column;
        align-items: flex-start;
        gap: 1.5rem;
    }
    .ride-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
    }
    .form-row-2, .form-row-3 {
        grid-template-columns: 1fr;
    }
}
