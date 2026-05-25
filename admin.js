<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CollegeConnect - Renting & Ride Sharing Platform</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- FontAwesome for Premium Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Custom Style -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- App Container -->
    <div class="app-container">
        
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
            <div class="brand">
                <i class="fa-solid fa-graduation-cap logo-icon"></i>
                <span class="logo-text">College<span>Connect</span></span>
            </div>
            
            <div class="user-profile-card">
                <div class="avatar-container">
                    <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100" alt="User Profile" class="avatar">
                    <span class="status-indicator online"></span>
                </div>
                <div class="user-details">
                    <h4 id="profile-name">Test Student</h4>
                    <p id="profile-email">student@college.edu</p>
                    <div id="verification-badge" class="badge verified">
                        <i class="fa-solid fa-circle-check"></i> Verified Student
                    </div>
                </div>
            </div>

            <nav class="nav-menu">
                <button class="nav-item active" data-tab="dashboard">
                    <i class="fa-solid fa-chart-pie"></i> Dashboard
                </button>
                <button class="nav-item" data-tab="rentals">
                    <i class="fa-solid fa-handshake"></i> Rentals
                </button>
                <button class="nav-item" data-tab="carpool">
                    <i class="fa-solid fa-car"></i> CarPool
                </button>
                <button class="nav-item" data-tab="verification">
                    <i class="fa-solid fa-id-card"></i> Verification
                </button>
                <button class="nav-item" data-tab="admin">
                    <i class="fa-solid fa-user-shield"></i> Admin Panel
                </button>
            </nav>

            <div class="sidebar-footer">
                <div class="connection-status">
                    <i class="fa-solid fa-circle-nodes"></i> Mock API Connected
                </div>
            </div>
        </aside>

        <!-- Main Content Area -->
        <main class="main-content">
            <!-- Header -->
            <header class="top-bar">
                <div class="search-bar-container">
                    <i class="fa-solid fa-magnifying-glass search-icon"></i>
                    <input type="text" id="global-search" placeholder="Search rides, books, tools...">
                </div>
                <div class="header-actions">
                    <button class="action-btn notifications-btn" id="notif-btn">
                        <i class="fa-regular fa-bell"></i>
                        <span class="badge-dot"></span>
                    </button>
                    <button class="action-btn theme-toggle-btn" id="theme-toggle">
                        <i class="fa-regular fa-moon"></i>
                    </button>
                    <div class="divider"></div>
                    <span class="college-tag"><i class="fa-solid fa-university"></i> Tech University</span>
                </div>
            </header>

            <!-- Views Viewport -->
            <div class="view-container">
                
                <!-- View: Dashboard -->
                <section id="tab-dashboard" class="tab-view active">
                    <div class="dashboard-hero">
                        <div class="hero-text">
                            <h1>Welcome to CollegeConnect</h1>
                            <p>Renting items, booking rides, and sharing resources with verified campus students.</p>
                        </div>
                        <div class="hero-actions">
                            <button class="btn btn-primary" onclick="switchTab('rentals')">
                                <i class="fa-solid fa-plus"></i> Browse Rentals
                            </button>
                            <button class="btn btn-secondary" onclick="switchTab('carpool')">
                                <i class="fa-solid fa-car"></i> Join a Ride
                            </button>
                        </div>
                    </div>

                    <!-- Metrics Grid -->
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-icon bg-indigo">
                                <i class="fa-solid fa-box-open"></i>
                            </div>
                            <div class="metric-data">
                                <h3>2</h3>
                                <p>Listed Products</p>
                            </div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon bg-emerald">
                                <i class="fa-solid fa-route"></i>
                            </div>
                            <div class="metric-data">
                                <h3>2</h3>
                                <p>Available Rides</p>
                            </div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-icon bg-amber">
                                <i class="fa-solid fa-shield-halved"></i>
                            </div>
                            <div class="metric-data">
                                <h3 id="dash-verif-status">Approved</h3>
                                <p>Verification Status</p>
                            </div>
                        </div>
                    </div>

                    <!-- Dual Panel Section -->
                    <div class="dashboard-panels">
                        <!-- Left Panel: Recent Rides -->
                        <div class="panel-card">
                            <div class="panel-header">
                                <h2>Featured Ride Shares</h2>
                                <button class="btn-text-link" onclick="switchTab('carpool')">View All</button>
                            </div>
                            <div class="panel-list" id="dash-rides-list">
                                <!-- Dynamic Rides -->
                            </div>
                        </div>

                        <!-- Right Panel: Available Items -->
                        <div class="panel-card">
                            <div class="panel-header">
                                <h2>Featured Rentals</h2>
                                <button class="btn-text-link" onclick="switchTab('rentals')">View All</button>
                            </div>
                            <div class="panel-list" id="dash-products-list">
                                <!-- Dynamic Products -->
                            </div>
                        </div>
                    </div>
                </section>

                <!-- View: Rentals -->
                <section id="tab-rentals" class="tab-view">
                    <div class="section-title-bar">
                        <div>
                            <h1>Product Rentals</h1>
                            <p>Rent items from classmates or list your own to earn extra cash.</p>
                        </div>
                        <button class="btn btn-primary" id="open-product-modal">
                            <i class="fa-solid fa-plus"></i> List an Item
                        </button>
                    </div>

                    <!-- Filters & Category Chips -->
                    <div class="filters-row">
                        <div class="category-chips" id="rental-categories">
                            <button class="chip active" data-category="All">All</button>
                            <button class="chip" data-category="Electronics">Electronics</button>
                            <button class="chip" data-category="Books">Books</button>
                            <button class="chip" data-category="Transport">Transport</button>
                            <button class="chip" data-category="Outfitting">Outfitting</button>
                            <button class="chip" data-category="Other">Other</button>
                        </div>
                    </div>

                    <!-- Products Grid -->
                    <div class="products-grid" id="products-grid-container">
                        <!-- Dynamic Products -->
                    </div>
                </section>

                <!-- View: CarPool -->
                <section id="tab-carpool" class="tab-view">
                    <div class="section-title-bar">
                        <div>
                            <h1>Ride Sharing / CarPool</h1>
                            <p>Book seats on rides with verified students, or share your commute.</p>
                        </div>
                        <button class="btn btn-primary" id="open-ride-modal">
                            <i class="fa-solid fa-plus"></i> Offer a Ride
                        </button>
                    </div>

                    <div class="rides-container">
                        <div class="rides-header-card">
                            <h3>Active Rides Leaving Soon</h3>
                        </div>
                        <div class="rides-list" id="rides-list-container">
                            <!-- Dynamic Rides -->
                        </div>
                    </div>
                </section>

                <!-- View: Verification -->
                <section id="tab-verification" class="tab-view">
                    <div class="verification-wrapper">
                        <div class="verification-status-panel card">
                            <h2>Identity Verification</h2>
                            <p class="subtitle">Complete your verified student status to list items, offer rides, and transact safely.</p>
                            
                            <div class="verification-status-display" id="verification-status-display">
                                <div class="status-icon-wrapper approved">
                                    <i class="fa-solid fa-circle-check"></i>
                                </div>
                                <div class="status-info">
                                    <h3>Status: Verified & Approved</h3>
                                    <p>Your student ID matches your profile details. You have full access to CollegeConnect.</p>
                                </div>
                            </div>

                            <div class="verification-form-container" id="verification-form-container" style="display: none;">
                                <form id="verification-form" enctype="multipart/form-data">
                                    <div class="form-row-2">
                                        <div class="file-upload-card">
                                            <i class="fa-solid fa-id-card upload-icon"></i>
                                            <h4>Upload Student ID</h4>
                                            <p>Front-facing student ID card showing name & logo</p>
                                            <input type="file" id="student_id" name="student_id" accept="image/*" required>
                                            <div class="file-preview-name" id="id-file-name">No file chosen</div>
                                        </div>

                                        <div class="file-upload-card">
                                            <i class="fa-solid fa-camera upload-icon"></i>
                                            <h4>Take / Upload Selfie</h4>
                                            <p>A clear selfie holding your student ID card</p>
                                            <input type="file" id="selfie" name="selfie" accept="image/*" required>
                                            <div class="file-preview-name" id="selfie-file-name">No file chosen</div>
                                        </div>
                                    </div>

                                    <button type="submit" class="btn btn-primary btn-block" style="margin-top: 2rem;">
                                        <i class="fa-solid fa-shield-halved"></i> Submit Verification
                                    </button>
                                </form>
                            </div>
                        </div>

                        <!-- FAQ/Info -->
                        <div class="info-card">
                            <h3><i class="fa-solid fa-shield-halved"></i> How Verification Works</h3>
                            <ul>
                                <li><strong>Mock AI Face Match:</strong> Our simulated confidence score checks if your selfie matches the photo on your Student ID card.</li>
                                <li><strong>Mock OCR Extractor:</strong> Student names and ID expiration dates are parsed and matched against your login credentials.</li>
                                <li><strong>Trust and Security:</strong> Only verified `.edu` students are allowed to initiate rentals or rides.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <!-- View: Admin -->
                <section id="tab-admin" class="tab-view">
                    <div class="section-title-bar">
                        <div>
                            <h1>System Administrator Panel</h1>
                            <p>Manage system users, view audit logs, and override student verifications.</p>
                        </div>
                        <div class="badge admin-pill"><i class="fa-solid fa-user-shield"></i> Admin Mode Active</div>
                    </div>

                    <div class="admin-grid">
                        <div class="admin-card card">
                            <h3>Active System Users</h3>
                            <div class="table-responsive">
                                <table class="admin-table">
                                    <thead>
                                        <tr>
                                            <th>User ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Verification Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="admin-users-table">
                                        <!-- Dynamic Admin Users -->
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    </div>

    <!-- Modal: List Product -->
    <div class="modal" id="product-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>List a Product for Rent</h2>
                <button class="modal-close" id="close-product-modal-btn">&times;</button>
            </div>
            <form id="product-form">
                <div class="form-group">
                    <label for="p-title">Product Title</label>
                    <input type="text" id="p-title" required placeholder="e.g. Graphing Calculator, Folding Bike">
                </div>
                <div class="form-row-2">
                    <div class="form-group">
                        <label for="p-category">Category</label>
                        <select id="p-category" required>
                            <option value="Electronics">Electronics</option>
                            <option value="Books">Books</option>
                            <option value="Transport">Transport</option>
                            <option value="Outfitting">Outfitting</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="p-price">Price</label>
                        <div class="price-input-group">
                            <input type="number" id="p-price" required placeholder="10" min="1">
                            <select id="p-unit" required>
                                <option value="HOUR">/ Hour</option>
                                <option value="DAY">/ Day</option>
                                <option value="WEEK">/ Week</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="form-group">
                    <label for="p-desc">Description</label>
                    <textarea id="p-desc" rows="3" required placeholder="Describe condition, pickup locations, etc."></textarea>
                </div>
                <div class="form-group">
                    <label for="p-image">Dummy Image URL (Optional)</label>
                    <input type="text" id="p-image" placeholder="https://images.unsplash.com/...">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="cancel-product-modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">List Product</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal: Offer Ride -->
    <div class="modal" id="ride-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Offer a CarPool / Ride</h2>
                <button class="modal-close" id="close-ride-modal-btn">&times;</button>
            </div>
            <form id="ride-form">
                <div class="form-row-2">
                    <div class="form-group">
                        <label for="r-origin">Origin / Pickup Location</label>
                        <input type="text" id="r-origin" required placeholder="e.g. Campus North Gate">
                    </div>
                    <div class="form-group">
                        <label for="r-dest">Destination</label>
                        <input type="text" id="r-dest" required placeholder="e.g. Airport, Downtown Hub">
                    </div>
                </div>
                <div class="form-row-3">
                    <div class="form-group">
                        <label for="r-time">Departure Time</label>
                        <input type="datetime-local" id="r-time" required>
                    </div>
                    <div class="form-group">
                        <label for="r-seats">Seats Available</label>
                        <input type="number" id="r-seats" required min="1" max="8" value="3">
                    </div>
                    <div class="form-group">
                        <label for="r-price">Price per Seat ($)</label>
                        <input type="number" id="r-price" required min="0" value="5">
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="cancel-ride-modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Post Ride Route</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal: Rent Product Booking -->
    <div class="modal" id="booking-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Rent Item Booking</h2>
                <button class="modal-close" id="close-booking-modal-btn">&times;</button>
            </div>
            <form id="booking-form">
                <input type="hidden" id="b-product-id">
                <div class="booking-item-details card">
                    <h3 id="b-product-title">Item Title</h3>
                    <p id="b-product-price">Price Details</p>
                </div>
                <div class="form-row-2">
                    <div class="form-group">
                        <label for="b-start">Rental Start Time</label>
                        <input type="datetime-local" id="b-start" required>
                    </div>
                    <div class="form-group">
                        <label for="b-end">Rental End Time</label>
                        <input type="datetime-local" id="b-end" required>
                    </div>
                </div>
                <div class="booking-summary-card">
                    <div class="summary-line">
                        <span>Total Price (Estimated)</span>
                        <strong id="b-total-price">$0.00</strong>
                    </div>
                    <p class="escrow-notice"><i class="fa-solid fa-lock"></i> Funds will be held in escrow until item is returned safely.</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="cancel-booking-modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Confirm & Book</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Toast Notification -->
    <div class="toast-container" id="toast-container"></div>

    <!-- App Script -->
    <script src="app.js"></script>
</body>
</html>
