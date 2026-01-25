document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById('welcomePopup');
    const closeBtn = document.getElementById('closePopup');
    const mainContent = document.querySelector('.main-content');
    const ctaBtn = document.getElementById('exploreServicesBtn');

    // Function to close popup
    const closePopup = () => {
        popup.style.opacity = '0';
        popup.style.pointerEvents = 'none'; // Prevent clicking after fade out
        mainContent.classList.add('active'); // Remove blur

        // Optional: Remove from DOM after transition to save resources
        setTimeout(() => {
            popup.style.display = 'none';
        }, 500);
    };

    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    if (ctaBtn) ctaBtn.addEventListener('click', closePopup); // Explore services also closes popup

    // === NEW ADMIN ACCESS Logic ===
    const triggerPrivate = document.getElementById('triggerPrivate');
    const adminLoginView = document.getElementById('adminLoginView'); // The full page generic overlay
    const adminDashboardView = document.getElementById('adminDashboardView'); // The dashboard
    const cancelLogin = document.getElementById('cancelLogin');

    // Login Inputs
    const passInput = document.getElementById('adminPassword');
    const submitPass = document.getElementById('submitPassword');
    const passError = document.getElementById('passError');

    // Dashboard Controls
    const adminLogout = document.getElementById('adminLogout');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.dash-content');

    // 1. Open Login Screen
    triggerPrivate.addEventListener('click', (e) => {
        e.preventDefault();
        adminLoginView.style.display = 'flex'; // Show fullscreen login
        closePopup(); // Close the welcome popup
    });

    // 2. Cancel Login (Back to Home)
    cancelLogin.addEventListener('click', () => {
        adminLoginView.style.display = 'none';
        mainContent.classList.add('active'); // Ensure main site is visible
    });

    // 3. Submit Password
    submitPass.addEventListener('click', () => {
        const password = passInput.value;
        if (password === 'LKCG') {
            // Success
            adminLoginView.style.display = 'none';
            adminDashboardView.style.display = 'block'; // Show Dashboard
            passInput.value = '';
            passError.style.display = 'none';
        } else {
            // Error
            passError.style.display = 'block';
            passInput.style.borderColor = 'red';
        }
    });

    // 4. Logout
    adminLogout.addEventListener('click', () => {
        adminDashboardView.style.display = 'none';
        mainContent.classList.add('active'); // Back to main site
    });

    // 5. Tab Switching Logic
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active to click
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(`tab-${tabId}`).classList.add('active');
        });
    });

    // === Dynamic Service & Account Management ===
    const openAddModal = document.getElementById('openAddModal');
    const openAccountModal = document.getElementById('openAccountModal');
    const openGIMModal = document.getElementById('openGIMModal'); // New
    const openGoldModal = document.getElementById('openGoldModal'); // New

    const addServiceModal = document.getElementById('addServiceModal');
    const closeAddModal = document.getElementById('closeAddModal');
    const saveServiceBtn = document.getElementById('saveServiceBtn');

    // Grids
    const adminServicesGrid = document.getElementById('adminServicesGrid');
    const publicServicesGrid = document.getElementById('publicServicesGrid');
    const publicAccountsGrid = document.getElementById('publicAccountsGrid');
    const publicGIMGrid = document.getElementById('publicGIMGrid');
    const publicGoldGrid = document.getElementById('publicGoldGrid');

    // Inputs
    const newServiceName = document.getElementById('newServiceName');
    const newServicePrice = document.getElementById('newServicePrice');
    const newServiceImageInput = document.getElementById('newServiceImage');

    let currentUploadType = 'service';

    // Helper to open modal with context
    function triggerAddModal(type, title, placeholderName, placeholderPrice) {
        currentUploadType = type;
        document.querySelector('.popup-title').innerText = title;
        newServiceName.placeholder = placeholderName;
        newServicePrice.placeholder = placeholderPrice;
        addServiceModal.style.display = 'flex';
        addServiceModal.style.opacity = '1';
    }

    if (openAddModal) openAddModal.addEventListener('click', () => triggerAddModal('service', 'Add Service', 'Service Name', 'Price'));
    if (openAccountModal) openAccountModal.addEventListener('click', () => triggerAddModal('account', 'Add Account', 'Account Title', 'Price'));
    if (openGIMModal) openGIMModal.addEventListener('click', () => triggerAddModal('gim', 'Add GIM Trade', 'Item Name', 'Trade Price / Offer'));
    if (openGoldModal) openGoldModal.addEventListener('click', () => triggerAddModal('gold', 'Add Gold Rate', 'Rate Title (e.g. Buy 100M)', 'Rate / Price'));

    if (closeAddModal) {
        closeAddModal.addEventListener('click', () => {
            addServiceModal.style.display = 'none';
        });
    }

    // Image Preview Handler
    const imageInput = document.getElementById('newServiceImage');
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewGrid = document.getElementById('imagePreviewGrid');

    if (imageInput) {
        imageInput.addEventListener('change', function () {
            const files = this.files;

            if (files.length > 0) {
                previewGrid.innerHTML = '';
                previewContainer.style.display = 'block';

                Array.from(files).forEach((file, index) => {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        const imgWrapper = document.createElement('div');
                        imgWrapper.style.cssText = 'position: relative; width: 80px; height: 80px; border-radius: 8px; overflow: hidden; border: 2px solid rgba(139, 92, 246, 0.3);';

                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.style.cssText = 'width: 100%; height: 100%; object-fit: cover;';

                        const badge = document.createElement('div');
                        badge.textContent = index + 1;
                        badge.style.cssText = 'position: absolute; top: 4px; right: 4px; background: rgba(139, 92, 246, 0.9); color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: 700;';

                        imgWrapper.appendChild(img);
                        imgWrapper.appendChild(badge);
                        previewGrid.appendChild(imgWrapper);
                    };
                    reader.readAsDataURL(file);
                });
            } else {
                previewContainer.style.display = 'none';
            }
        });
    }

    // Save Logic (Multi-Image Support)
    if (saveServiceBtn) {
        saveServiceBtn.addEventListener('click', () => {
            // Re-query inputs to ensure we have the latest references if DOM changed
            const nameInput = document.getElementById('newServiceName');
            const priceInput = document.getElementById('newServicePrice');
            const imageInput = document.getElementById('newServiceImage');

            const name = nameInput.value;
            const price = priceInput.value;
            const files = imageInput.files;

            if (name && price && files.length > 0) {
                const imageUrls = [];
                let processed = 0;

                Array.from(files).forEach(file => {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        imageUrls.push(e.target.result);
                        processed++;

                        if (processed === files.length) {
                            saveItemToStorage(name, price, imageUrls, currentUploadType);
                            loadItems();

                            // Reset inputs
                            nameInput.value = '';
                            priceInput.value = '';
                            imageInput.value = '';

                            // Reset preview container
                            const previewContainer = document.getElementById('imagePreviewContainer');
                            const previewGrid = document.getElementById('imagePreviewGrid');
                            if (previewContainer) previewContainer.style.display = 'none';
                            if (previewGrid) previewGrid.innerHTML = '';

                            // Close modal
                            addServiceModal.style.display = 'none';

                            // Hide error if it was showing
                            const errorMsg = document.getElementById('serviceError');
                            if (errorMsg) errorMsg.style.display = 'none';
                        }
                    };
                    reader.readAsDataURL(file);
                });

            } else {
                // Show inline error instead of alert
                const errorMsg = document.getElementById('serviceError');
                if (errorMsg) {
                    errorMsg.style.display = 'block';

                    // Shake animation for attention
                    errorMsg.style.animation = 'shake 0.5s';
                    setTimeout(() => errorMsg.style.animation = '', 500);
                }
            }
        });
    }

    // Function to Render Cards
    function renderCard(container, name, price, images, isAdmin, type) {
        const card = document.createElement('div');
        card.className = 'service-card';
        if (isAdmin) card.classList.add('admin-card');

        const imgList = Array.isArray(images) ? images : [images];
        const mainImg = imgList[0];

        // Specific Border Colors
        let borderColor = '#2d3748';
        if (type === 'account') borderColor = '#06b6d4';
        if (type === 'gim') borderColor = '#10b981';
        if (type === 'gold') borderColor = '#f59e0b';

        if (!isAdmin) card.style.borderColor = borderColor;

        // Generate quantity options
        let quantityOptions = '';
        for (let i = 1; i <= 50; i++) {
            quantityOptions += `<option value="${i}">${i}</option>`;
        }

        let actionBtn = '';
        if (isAdmin) {
            actionBtn = `<button class="delete-btn" data-name="${name}" style="background: red; border: none; color: white; border-radius: 4px; padding: 5px 10px; margin-top: 10px; cursor: pointer; font-size: 0.8rem;">Delete Item</button>`;
        } else {
            // Dynamic Button Text/Color
            let btnText = 'Order Now';
            let btnStyle = '';
            if (type === 'account') { btnText = 'Buy Account'; btnStyle = 'background: linear-gradient(45deg, #06b6d4, #3b82f6);'; }
            if (type === 'gim') { btnText = 'Trade / Buy'; btnStyle = 'background: linear-gradient(45deg, #10b981, #059669);'; }
            if (type === 'gold') { btnText = 'Exchange Gold'; btnStyle = 'background: linear-gradient(45deg, #f59e0b, #d97706);'; }

            // Quantity Dropdown (Clearly Visible with Arrow)
            const quantityDropdown = `
                <div style="margin-top: 12px; margin-bottom: 8px;">
                    <label style="display: block; color: #a0a0b0; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Quantity</label>
                    <div style="position: relative; width: 100%;">
                        <select class="quantity-selector" data-item="${name}" style="width: 100%; padding: 10px 40px 10px 12px; background: rgba(139, 92, 246, 0.15); border: 2px solid rgba(139, 92, 246, 0.4); border-radius: 8px; color: #c084fc; font-size: 1rem; font-weight: 700; cursor: pointer; outline: none; transition: all 0.3s; appearance: none; -webkit-appearance: none; -moz-appearance: none;">
                            ${quantityOptions}
                        </select>
                        <i class="ri-arrow-down-s-line" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 1.5rem; color: #c084fc; pointer-events: none;"></i>
                    </div>
                </div>
            `;

            // Check if multiple images exist
            if (imgList.length > 1) {
                // Two buttons: Order Now (left) and Detail (right)
                actionBtn = `
                    ${quantityDropdown}
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px;">
                        <button class="cta-button primary" onclick="openOrderModal('${name}')" style="padding: 12px; font-size: 0.9rem; ${btnStyle}">${btnText}</button>
                        <button class="cta-button primary" onclick="viewItemDetails('${name}')" style="padding: 12px; font-size: 0.9rem; background: linear-gradient(45deg, #6366f1, #8b5cf6);">Detail</button>
                    </div>
                `;
            } else {
                // Single button: Order Now (full width)
                actionBtn = `
                    ${quantityDropdown}
                    <button class="cta-button primary" onclick="openOrderModal('${name}')" style="margin-top:10px; padding: 12px; font-size: 0.9rem; width:100%; ${btnStyle}">${btnText}</button>
                `;
            }
        }

        let imgHtml = `<img src="${mainImg}" alt="${name}" class="service-img">`;
        if (imgList.length > 1) {
            imgHtml += `<div style="text-align:center; font-size:0.8rem; color:var(--text-muted); margin-top:-10px; margin-bottom:10px;">+${imgList.length - 1} more photos</div>`;
        }

        card.innerHTML = `
            ${imgHtml}
            <h4 style="font-size:1.2rem; margin-bottom:5px;">${name}</h4>
            <div class="price-tag" style="background: ${borderColor}; font-size:1rem;">${price}</div>
            ${actionBtn}
        `;


        if (isAdmin) {
            card.querySelector('.delete-btn').addEventListener('click', function () {
                showConfirmModal('Are you sure you want to delete this item?', () => {
                    removeItemFromStorage(name, type); // Pass type to ensure correct item is deleted
                    loadItems();
                });
            });
        }
        container.appendChild(card);
    }

    // === CUSTOM CONFIRM MODAL ===
    let confirmCallback = null; // Store the callback here

    window.showConfirmModal = function (message, onConfirm) {
        const modal = document.getElementById('deleteConfirmModal');
        const messageElement = document.getElementById('deleteConfirmMessage');

        if (modal && messageElement) {
            // Store callback
            confirmCallback = onConfirm;

            // Update message and show modal
            messageElement.innerText = message;
            modal.style.display = 'flex';
            modal.style.opacity = '1';
        }
    };

    // Setup Yes/No buttons ONCE on page load
    const deleteYesBtn = document.getElementById('deleteConfirmYes');
    const deleteNoBtn = document.getElementById('deleteConfirmNo');
    const deleteModal = document.getElementById('deleteConfirmModal');

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            if (deleteModal) deleteModal.style.display = 'none';
            if (confirmCallback) {
                confirmCallback(); // Execute the delete action
                confirmCallback = null; // Clear callback
            }
        });
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', () => {
            if (deleteModal) deleteModal.style.display = 'none';
            confirmCallback = null; // Clear callback without executing
        });
    }

    // Local Storage Helpers
    function saveItemToStorage(name, price, images, type) {
        let items = JSON.parse(localStorage.getItem('runecore_items')) || [];
        items.push({ name, price, images, type });
        localStorage.setItem('runecore_items', JSON.stringify(items));
    }

    function updateItemInStorage(oldName, newName, newPrice, newImages, type) {
        let items = JSON.parse(localStorage.getItem('runecore_items')) || [];
        const index = items.findIndex(i => i.name === oldName);
        if (index !== -1) {
            items[index].name = newName;
            items[index].price = newPrice;
            items[index].type = type; // ensure type is updated if needed
            if (newImages) {
                items[index].images = newImages; // Update image only if new one provided
            }
            localStorage.setItem('runecore_items', JSON.stringify(items));
        }
    }

    function removeItemFromStorage(nameToDelete, typeToDelete) {
        let items = JSON.parse(localStorage.getItem('runecore_items')) || [];
        console.log('Before delete:', items.length, 'items');
        console.log('Deleting:', nameToDelete, 'Type:', typeToDelete);

        // Filter by BOTH name AND type to avoid deleting items with same name in different categories
        items = items.filter(item => !(item.name === nameToDelete && item.type === typeToDelete));

        console.log('After delete:', items.length, 'items');
        localStorage.setItem('runecore_items', JSON.stringify(items));
    }

    function loadItems() {
        let items = JSON.parse(localStorage.getItem('runecore_items')) || [];

        // Clear all grids
        if (adminServicesGrid) adminServicesGrid.innerHTML = '';
        if (publicServicesGrid) publicServicesGrid.innerHTML = '';
        if (publicAccountsGrid) publicAccountsGrid.innerHTML = '';
        if (publicGIMGrid) publicGIMGrid.innerHTML = '';
        if (publicGoldGrid) publicGoldGrid.innerHTML = '';

        if (items.length > 0) {
            items.forEach(item => {
                const type = item.type || 'service';
                const imgs = item.images || item.img;

                // ADMIN: Show all
                if (adminServicesGrid) renderCard(adminServicesGrid, item.name, item.price, imgs, true, type);

                // PUBLIC: Distribute
                if (type === 'service' && publicServicesGrid) renderCard(publicServicesGrid, item.name, item.price, imgs, false, 'service');
                if (type === 'account' && publicAccountsGrid) renderCard(publicAccountsGrid, item.name, item.price, imgs, false, 'account');
                if (type === 'gim' && publicGIMGrid) renderCard(publicGIMGrid, item.name, item.price, imgs, false, 'gim');
                if (type === 'gold' && publicGoldGrid) renderCard(publicGoldGrid, item.name, item.price, imgs, false, 'gold');
            });
        } else {
            if (adminServicesGrid) adminServicesGrid.innerHTML = '<p class="empty-state" style="color: var(--text-muted); text-align: center; grid-column: 1/-1;">No items added yet.</p>';
            // Keep public grids empty - no "No items" messages for public
        }
    }

    // Load saved items on boot
    loadItems();

    // === VIEW ITEM DETAILS (Multi-Image Gallery) ===
    window.viewItemDetails = function (itemName) {
        console.log('viewItemDetails called with:', itemName);

        let items = JSON.parse(localStorage.getItem('runecore_items')) || [];
        const item = items.find(i => i.name === itemName);

        console.log('Found item:', item);

        if (item && item.images) {
            const images = Array.isArray(item.images) ? item.images : [item.images];
            console.log('Images to display:', images.length);

            // Use existing lightbox
            const lightbox = document.getElementById('imageLightbox');
            const lightboxImg = document.getElementById('lightboxImg');
            const imgCounter = document.getElementById('imgCounter');
            const closeLightbox = document.getElementById('closeLightbox');
            const prevImg = document.getElementById('prevImg');
            const nextImg = document.getElementById('nextImg');

            console.log('Lightbox elements:', { lightbox, lightboxImg, imgCounter });

            if (!lightbox || !lightboxImg || !imgCounter) {
                console.error('Lightbox elements not found!');
                return;
            }

            let currentIndex = 0;

            function showImage(index) {
                currentIndex = index;
                lightboxImg.src = images[index];
                imgCounter.innerText = `${index + 1} / ${images.length}`;
                console.log('Showing image', index + 1, 'of', images.length);
            }

            function nextImage() {
                currentIndex = (currentIndex + 1) % images.length;
                showImage(currentIndex);
            }

            function prevImage() {
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                showImage(currentIndex);
            }

            // Show lightbox
            lightbox.style.display = 'flex';
            lightbox.style.opacity = '1';
            console.log('Lightbox should be visible now');
            showImage(0);

            // Remove old event listeners if they exist
            if (closeLightbox) {
                closeLightbox.onclick = () => {
                    lightbox.style.display = 'none';
                    lightbox.style.opacity = '0';
                };
            }

            if (nextImg) nextImg.onclick = () => nextImage();
            if (prevImg) prevImg.onclick = () => prevImage();

            // Close on background click
            lightbox.onclick = (e) => {
                if (e.target === lightbox) {
                    lightbox.style.display = 'none';
                    lightbox.style.opacity = '0';
                }
            };
        } else {
            console.error('Item not found or no images');
        }
    };

    // === TICKET SYSTEM (Advanced) ===
    // Functions for Ticket Management
    window.deleteTicket = function (id) {
        showConfirmModal('Delete this ticket permanently?', () => {
            let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
            tickets = tickets.filter(t => t.id !== id);
            localStorage.setItem('runecore_tickets', JSON.stringify(tickets));
            loadAdminTickets();
            // Also refresh user view if needed
            if (window.loadUserTickets) window.loadUserTickets();
        });
    };

    // === Ticket System Logic ===
    const orderTicketModal = document.getElementById('orderTicketModal');
    const closeOrderModal = document.getElementById('closeOrderModal');
    const submitTicketBtn = document.getElementById('submitTicketBtn');
    const orderServiceName = document.getElementById('orderServiceName');
    const navAdminTrigger = document.getElementById('navAdminTrigger');

    // Stats
    const statTotal = document.querySelector('.stat-card.blue h3');
    const statPending = document.querySelector('.stat-card.yellow h3');

    if (navAdminTrigger) {
        navAdminTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            if (adminLoginView) adminLoginView.style.display = 'flex';
        });
    }

    window.openOrderModal = function (serviceName) {
        if (orderServiceName) orderServiceName.innerText = serviceName;
        if (orderTicketModal) {
            orderTicketModal.style.display = 'flex';
            orderTicketModal.style.opacity = '1';
        }
    };

    if (closeOrderModal) {
        closeOrderModal.addEventListener('click', () => {
            orderTicketModal.style.display = 'none';
        });
    }

    if (submitTicketBtn) {
        submitTicketBtn.addEventListener('click', () => {
            // Get logged in user info
            const session = JSON.parse(localStorage.getItem('runecore_session')) || null;
            const username = session && session.username ? session.username : 'Guest';

            const ticket = {
                id: 'T-' + Math.floor(Math.random() * 10000),
                service: orderServiceName ? orderServiceName.innerText : 'General',
                rsn: document.getElementById('ticketRSN').value,
                discord: document.getElementById('ticketDiscord').value,
                type: document.getElementById('ticketType').value,
                stats: document.getElementById('ticketStats').value,
                payment: document.getElementById('ticketPayment').value,
                notes: document.getElementById('ticketNotes').value,
                status: 'Pending',
                date: new Date().toLocaleDateString(),
                username: username, // Add username to ticket
                userId: session ? session.userId : null
            };

            if (ticket.rsn && ticket.discord) {
                saveTicket(ticket);
                successToast('🎉 Your order has been received! Our elite team will review your request and reach out to you on Discord within 24 hours. Thank you for choosing VortexRune Elite!', '✅ Order Successfully Submitted!');
                orderTicketModal.style.display = 'none';
                // Clear inputs
                document.getElementById('ticketRSN').value = '';
                document.getElementById('ticketDiscord').value = '';
            } else {
                errorToast('Please fill in RSN and Discord ID', 'Missing Information');
            }
        });
    }

    function saveTicket(ticket) {
        let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
        tickets.unshift(ticket);
        localStorage.setItem('runecore_tickets', JSON.stringify(tickets));

        // Save ID to user's local history (for My Tickets)
        let myIds = JSON.parse(localStorage.getItem('runecore_my_ids')) || [];
        myIds.push(ticket.id);
        localStorage.setItem('runecore_my_ids', JSON.stringify(myIds));

        loadAdminTickets();
        if (window.loadUserTickets) window.loadUserTickets(); // Refresh user view if open
    }

    // === Global Status Change Handler ===
    window.changeStatus = function (id, newStatus) {
        let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
        const index = tickets.findIndex(t => t.id === id);
        if (index !== -1) {
            tickets[index].status = newStatus;
            localStorage.setItem('runecore_tickets', JSON.stringify(tickets));
            loadAdminTickets(); // Refresh UI
            // Also refresh user view if needed
            if (window.loadUserTickets) window.loadUserTickets();
        }
    };

    // Updated Admin Ticket List: Left Delete, Right Dropdown
    function loadAdminTickets() {
        let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];

        if (statTotal) statTotal.innerText = tickets.length;
        if (statPending) statPending.innerText = tickets.filter(t => t.status === 'Pending').length;

        const container = document.querySelector('#tab-tickets .empty-placeholder-box') || document.querySelector('#tab-tickets .ticket-list').parentElement;

        // Ensure we are targeting the right container logic
        // If ticket-list exists, use its parent, otherwise use placeholder
        let targetContainer = document.querySelector('#tab-tickets .ticket-list');
        if (!targetContainer) {
            const placeholder = document.querySelector('#tab-tickets .empty-placeholder-box');
            if (placeholder) targetContainer = placeholder;
        }

        if (tickets.length > 0) {
            let html = '<div class="ticket-list" style="display:grid; gap:10px; width:100%;">';
            tickets.forEach(t => {
                // Determine styling based on status for dropdown
                let statusClass = t.status.toLowerCase().replace(' ', '-');
                if (statusClass === 'in-progress') statusClass = 'progress';

                html += `
                <div class="ticket-card">
                    <!-- 1. LEFT: Delete Button -->
                    <div>
                        <button onclick="deleteTicket('${t.id}')" class="ticket-delete-btn" title="Delete Ticket">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>

                    <!-- 2. CENTER: Info -->
                    <div>
                        <h4 style="color:white; margin-bottom:5px;">${t.service} <span style="font-size:0.8rem; color:var(--primary-gold);">#${t.id}</span></h4>
                        <p style="color:var(--admin-text-sub); font-size:0.9rem;">${t.rsn} | ${t.discord}</p>
                        <p style="color:var(--admin-text-sub); font-size:0.8rem; margin-top:3px;">Type: ${t.type}</p>
                    </div>

                    <!-- 3. RIGHT: Status Dropdown & View -->
                    <div style="text-align:right; display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
                        <select onchange="changeStatus('${t.id}', this.value)" class="status-dropdown ${statusClass}">
                            <option value="Pending" ${t.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                            <option value="Completed" ${t.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        </select>
                        <button onclick="viewTicket('${t.id}')" class="view-btn">View</button>
                    </div>
                </div>`;
            });
            html += '</div>';

            // Handle replacing the container content properly
            const parent = document.getElementById('tab-tickets');
            // Remove existing list or placeholder
            const oldList = parent.querySelector('.ticket-list');
            const oldPlaceholder = parent.querySelector('.empty-placeholder-box');

            if (oldList) oldList.remove();
            if (oldPlaceholder) oldPlaceholder.remove();

            // Insert new list after title
            const title = parent.querySelector('.section-title');
            title.insertAdjacentHTML('afterend', html);

        } else {
            // Revert to placeholder
            const parent = document.getElementById('tab-tickets');
            const oldList = parent.querySelector('.ticket-list');
            if (oldList) oldList.remove();

            if (!parent.querySelector('.empty-placeholder-box')) {
                const title = parent.querySelector('.section-title');
                title.insertAdjacentHTML('afterend', `
                <div class="empty-placeholder-box">
                    <i class="ri-group-line large-icon"></i>
                    <p>No tickets yet</p>
                    <span>Service requests will appear here</span>
                </div>`);
            }
        }
    }

    // === Chat Persistence Logic ===
    function getMessages(ticketId) {
        let chatData = JSON.parse(localStorage.getItem('runecore_chats')) || {};
        return chatData[ticketId] || [];
    }

    function saveMessage(ticketId, message, sender, username = null) {
        let chatData = JSON.parse(localStorage.getItem('runecore_chats')) || {};
        if (!chatData[ticketId]) chatData[ticketId] = [];

        const now = new Date();
        chatData[ticketId].push({
            sender: sender,
            username: username || sender,
            text: message,
            time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            fullTime: now.toLocaleString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                month: 'short',
                day: 'numeric'
            }),
            timestamp: now.getTime(),
            read: false,
            delivered: true
        });

        localStorage.setItem('runecore_chats', JSON.stringify(chatData));
    }

    let activeChatID = null;

    window.viewTicket = function (id) {
        let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
        const t = tickets.find(x => x.id === id);
        if (t) {
            // Open Chat Modal
            activeChatID = id;
            const chatModal = document.getElementById('ticketChatModal');
            const chatHeader = document.getElementById('chatTicketID');
            const chatMessages = document.getElementById('chatMessages');

            if (chatHeader) chatHeader.innerText = `#${t.id} - ${t.service}`;
            if (chatModal) {
                chatModal.style.display = 'flex';
                setTimeout(() => chatModal.style.opacity = '1', 10);
            }

            loadChatMessages(id);
        }
    };

    function loadChatMessages(id) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const messages = getMessages(id);
        chatMessages.innerHTML = '<p style="text-align: center; color: var(--text-muted); font-size: 0.9rem;">Start of conversation</p>';

        messages.forEach(msg => {
            const bubble = document.createElement('div');
            const isAdminView = adminDashboardView.style.display !== 'none';
            const isSentByMe = isAdminView ? (msg.sender === 'Admin') : (msg.sender !== 'Admin');

            bubble.className = `message-bubble ${isSentByMe ? 'message-sent' : 'message-received'}`;

            // Read status icons (double tick)
            let statusIcon = '';
            if (isSentByMe) {
                if (msg.read) {
                    statusIcon = '<i class="ri-check-double-line" style="color: #06b6d4;"></i>';
                } else if (msg.delivered) {
                    statusIcon = '<i class="ri-check-double-line" style="color: rgba(255,255,255,0.4);"></i>';
                } else {
                    statusIcon = '<i class="ri-check-line" style="color: rgba(255,255,255,0.4);"></i>';
                }
            }

            const displayName = msg.username || msg.sender;
            const displayTime = msg.fullTime || msg.time;

            bubble.innerHTML = `
                <div class="message-header">
                    <span class="message-sender">${displayName}</span>
                </div>
                <div class="message-text">${msg.text}</div>
                <div class="message-meta">
                    <span class="message-time">${displayTime}</span>
                    ${statusIcon}
                </div>
            `;
            chatMessages.appendChild(bubble);
        });

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Chat Actions
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const closeChatModal = document.getElementById('closeChatModal');

    if (sendChatBtn) {
        sendChatBtn.addEventListener('click', () => {
            if (!activeChatID || !chatInput.value.trim()) return;

            const isAdminView = adminDashboardView.style.display !== 'none';
            let sender, username;

            if (isAdminView) {
                sender = 'Admin';
                username = 'Admin';
            } else {
                sender = 'Customer';
                // Get customer username from session
                const session = JSON.parse(localStorage.getItem('runecore_session')) || null;
                username = session && session.username ? session.username : 'Guest';
            }

            saveMessage(activeChatID, chatInput.value, sender, username);
            chatInput.value = '';
            loadChatMessages(activeChatID);
        });
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChatBtn.click();
        });
    }

    if (closeChatModal) {
        closeChatModal.addEventListener('click', () => {
            document.getElementById('ticketChatModal').style.display = 'none';
            activeChatID = null;
        });
    }

    // === My Tickets Logic ===
    const navMyTickets = document.getElementById('navMyTickets');
    const myTicketsModal = document.getElementById('myTicketsModal');
    const closeMyTicketsModal = document.getElementById('closeMyTicketsModal');
    const myTicketsContainer = document.getElementById('myTicketsContainer');

    if (navMyTickets) {
        navMyTickets.addEventListener('click', (e) => {
            e.preventDefault();
            loadUserTickets();
            myTicketsModal.style.display = 'flex';
            myTicketsModal.style.opacity = '1';
        });
    }

    if (closeMyTicketsModal) {
        closeMyTicketsModal.addEventListener('click', () => {
            myTicketsModal.style.display = 'none';
        });
    }

    window.loadUserTickets = function () {
        if (!myTicketsContainer) return;

        let tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
        let myIds = JSON.parse(localStorage.getItem('runecore_my_ids')) || [];

        // Filter tickets that belong to this user
        let myTickets = tickets.filter(t => myIds.includes(t.id));

        if (myTickets.length > 0) {
            let html = '<div style="display:grid; gap:10px;">';
            myTickets.forEach(t => {
                let statusClass = t.status.toLowerCase().replace(' ', '-');
                if (statusClass === 'in-progress') statusClass = 'progress';

                html += `
                    <div class="ticket-card" style="grid-template-columns: 1fr auto;">
                        <!-- No Delete Button for Users -->
                        <div>
                             <h4 style="color:white; margin-bottom:5px;">${t.service} <span style="font-size:0.8rem; color:var(--primary-gold);">#${t.id}</span></h4>
                             <p style="color:var(--admin-text-sub); font-size:0.9rem;">${t.rsn}</p>
                             <p style="color:#aaa; font-size:0.8rem;">${t.date}</p>
                        </div>
                        <div style="text-align:right; display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
                            <span class="status-badge ${statusClass}">${t.status}</span>
                            <button onclick="viewTicket('${t.id}')" class="view-btn">View Details</button>
                        </div>
                    </div>
                 `;
            });
            html += '</div>';
            myTicketsContainer.innerHTML = html;
        } else {
            myTicketsContainer.innerHTML = '<p class="empty-state" style="color: var(--text-muted); text-align: center; margin-top: 50px;">You haven\'t submitted any tickets yet.</p>';
        }
    }

    // === EXPLOSION EFFECTS FOR COINS & RUNES ===
    function createExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Add shake to clicked element
        element.classList.add('shake-element');
        setTimeout(() => element.classList.remove('shake-element'), 500);

        // Create blast wave
        const blastWave = document.createElement('div');
        blastWave.className = 'blast-wave';
        blastWave.style.left = `${centerX}px`;
        blastWave.style.top = `${centerY}px`;
        document.body.appendChild(blastWave);
        setTimeout(() => blastWave.remove(), 600);

        // Create explosion particles
        const particleEmojis = ['💥', '✨', '⭐', '💫', '🌟', '💰', '🪙', '💎'];
        const particleCount = 12;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'explosion-particle';
            particle.textContent = particleEmojis[Math.floor(Math.random() * particleEmojis.length)];

            // Random direction
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 80 + Math.random() * 60;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const rotate = Math.random() * 720 - 360;

            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            particle.style.setProperty('--rotate', `${rotate}deg`);

            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 800);
        }
    }

    // Add click handlers to all coins and runes (no nested DOMContentLoaded needed)
    const coins = document.querySelectorAll('.coin');
    const runes = document.querySelectorAll('.rune-particle');

    [...coins, ...runes].forEach(element => {
        element.addEventListener('click', function (e) {
            e.preventDefault();
            createExplosion(this);
        });
    });

    loadAdminTickets();
});
