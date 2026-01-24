// ============================================
// EMAIL AUTHENTICATION SYSTEM
// ============================================

// Simple hash function for password (for demo purposes only)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// Proper MD5 hash for Gravatar
function md5(string) {
    function rotateLeft(value, amount) {
        return (value << amount) | (value >>> (32 - amount));
    }

    function addUnsigned(x, y) {
        const lsw = (x & 0xFFFF) + (y & 0xFFFF);
        const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
        return (msw << 16) | (lsw & 0xFFFF);
    }

    function F(x, y, z) { return (x & y) | ((~x) & z); }
    function G(x, y, z) { return (x & z) | (y & (~z)); }
    function H(x, y, z) { return (x ^ y ^ z); }
    function I(x, y, z) { return (y ^ (x | (~z))); }

    function FF(a, b, c, d, x, s, ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    }

    function GG(a, b, c, d, x, s, ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    }

    function HH(a, b, c, d, x, s, ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    }

    function II(a, b, c, d, x, s, ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    }

    function convertToWordArray(string) {
        let lWordCount;
        const lMessageLength = string.length;
        const lNumberOfWords_temp1 = lMessageLength + 8;
        const lNumberOfWords_temp2 = (lNumberOfWords_temp1 - (lNumberOfWords_temp1 % 64)) / 64;
        const lNumberOfWords = (lNumberOfWords_temp2 + 1) * 16;
        const lWordArray = Array(lNumberOfWords - 1);
        let lBytePosition = 0;
        let lByteCount = 0;
        while (lByteCount < lMessageLength) {
            lWordCount = (lByteCount - (lByteCount % 4)) / 4;
            lBytePosition = (lByteCount % 4) * 8;
            lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition));
            lByteCount++;
        }
        lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
        lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
        lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
        return lWordArray;
    }

    function wordToHex(lValue) {
        let wordToHexValue = "", wordToHexValue_temp = "", lByte, lCount;
        for (lCount = 0; lCount <= 3; lCount++) {
            lByte = (lValue >>> (lCount * 8)) & 255;
            wordToHexValue_temp = "0" + lByte.toString(16);
            wordToHexValue = wordToHexValue + wordToHexValue_temp.substr(wordToHexValue_temp.length - 2, 2);
        }
        return wordToHexValue;
    }

    const x = Array();
    let k, AA, BB, CC, DD, a, b, c, d;
    const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
    const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
    const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
    const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

    string = string.toString();
    x = convertToWordArray(string);
    a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;

    for (k = 0; k < x.length; k += 16) {
        AA = a; BB = b; CC = c; DD = d;
        a = FF(a, b, c, d, x[k + 0], S11, 0xD76AA478);
        d = FF(d, a, b, c, x[k + 1], S12, 0xE8C7B756);
        c = FF(c, d, a, b, x[k + 2], S13, 0x242070DB);
        b = FF(b, c, d, a, x[k + 3], S14, 0xC1BDCEEE);
        a = FF(a, b, c, d, x[k + 4], S11, 0xF57C0FAF);
        d = FF(d, a, b, c, x[k + 5], S12, 0x4787C62A);
        c = FF(c, d, a, b, x[k + 6], S13, 0xA8304613);
        b = FF(b, c, d, a, x[k + 7], S14, 0xFD469501);
        a = FF(a, b, c, d, x[k + 8], S11, 0x698098D8);
        d = FF(d, a, b, c, x[k + 9], S12, 0x8B44F7AF);
        c = FF(c, d, a, b, x[k + 10], S13, 0xFFFF5BB1);
        b = FF(b, c, d, a, x[k + 11], S14, 0x895CD7BE);
        a = FF(a, b, c, d, x[k + 12], S11, 0x6B901122);
        d = FF(d, a, b, c, x[k + 13], S12, 0xFD987193);
        c = FF(c, d, a, b, x[k + 14], S13, 0xA679438E);
        b = FF(b, c, d, a, x[k + 15], S14, 0x49B40821);
        a = GG(a, b, c, d, x[k + 1], S21, 0xF61E2562);
        d = GG(d, a, b, c, x[k + 6], S22, 0xC040B340);
        c = GG(c, d, a, b, x[k + 11], S23, 0x265E5A51);
        b = GG(b, c, d, a, x[k + 0], S24, 0xE9B6C7AA);
        a = GG(a, b, c, d, x[k + 5], S21, 0xD62F105D);
        d = GG(d, a, b, c, x[k + 10], S22, 0x2441453);
        c = GG(c, d, a, b, x[k + 15], S23, 0xD8A1E681);
        b = GG(b, c, d, a, x[k + 4], S24, 0xE7D3FBC8);
        a = GG(a, b, c, d, x[k + 9], S21, 0x21E1CDE6);
        d = GG(d, a, b, c, x[k + 14], S22, 0xC33707D6);
        c = GG(c, d, a, b, x[k + 3], S23, 0xF4D50D87);
        b = GG(b, c, d, a, x[k + 8], S24, 0x455A14ED);
        a = GG(a, b, c, d, x[k + 13], S21, 0xA9E3E905);
        d = GG(d, a, b, c, x[k + 2], S22, 0xFCEFA3F8);
        c = GG(c, d, a, b, x[k + 7], S23, 0x676F02D9);
        b = GG(b, c, d, a, x[k + 12], S24, 0x8D2A4C8A);
        a = HH(a, b, c, d, x[k + 5], S31, 0xFFFA3942);
        d = HH(d, a, b, c, x[k + 8], S32, 0x8771F681);
        c = HH(c, d, a, b, x[k + 11], S33, 0x6D9D6122);
        b = HH(b, c, d, a, x[k + 14], S34, 0xFDE5380C);
        a = HH(a, b, c, d, x[k + 1], S31, 0xA4BEEA44);
        d = HH(d, a, b, c, x[k + 4], S32, 0x4BDECFA9);
        c = HH(c, d, a, b, x[k + 7], S33, 0xF6BB4B60);
        b = HH(b, c, d, a, x[k + 10], S34, 0xBEBFBC70);
        a = HH(a, b, c, d, x[k + 13], S31, 0x289B7EC6);
        d = HH(d, a, b, c, x[k + 0], S32, 0xEAA127FA);
        c = HH(c, d, a, b, x[k + 3], S33, 0xD4EF3085);
        b = HH(b, c, d, a, x[k + 6], S34, 0x4881D05);
        a = HH(a, b, c, d, x[k + 9], S31, 0xD9D4D039);
        d = HH(d, a, b, c, x[k + 12], S32, 0xE6DB99E5);
        c = HH(c, d, a, b, x[k + 15], S33, 0x1FA27CF8);
        b = HH(b, c, d, a, x[k + 2], S34, 0xC4AC5665);
        a = II(a, b, c, d, x[k + 0], S41, 0xF4292244);
        d = II(d, a, b, c, x[k + 7], S42, 0x432AFF97);
        c = II(c, d, a, b, x[k + 14], S43, 0xAB9423A7);
        b = II(b, c, d, a, x[k + 5], S44, 0xFC93A039);
        a = II(a, b, c, d, x[k + 12], S41, 0x655B59C3);
        d = II(d, a, b, c, x[k + 3], S42, 0x8F0CCC92);
        c = II(c, d, a, b, x[k + 10], S43, 0xFFEFF47D);
        b = II(b, c, d, a, x[k + 1], S44, 0x85845DD1);
        a = II(a, b, c, d, x[k + 8], S41, 0x6FA87E4F);
        d = II(d, a, b, c, x[k + 15], S42, 0xFE2CE6E0);
        c = II(c, d, a, b, x[k + 6], S43, 0xA3014314);
        b = II(b, c, d, a, x[k + 13], S44, 0x4E0811A1);
        a = II(a, b, c, d, x[k + 4], S41, 0xF7537E82);
        d = II(d, a, b, c, x[k + 11], S42, 0xBD3AF235);
        c = II(c, d, a, b, x[k + 2], S43, 0x2AD7D2BB);
        b = II(b, c, d, a, x[k + 9], S44, 0xEB86D391);
        a = addUnsigned(a, AA);
        b = addUnsigned(b, BB);
        c = addUnsigned(c, CC);
        d = addUnsigned(d, DD);
    }

    return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
}

// Generate Gravatar URL from email
function getGravatarUrl(email) {
    const cleanEmail = email.trim().toLowerCase();
    const hash = md5(cleanEmail);
    return `https://www.gravatar.com/avatar/${hash}?d=identicon&s=200`;
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Get all users from localStorage
function getAllUsers() {
    return JSON.parse(localStorage.getItem('runecore_users')) || [];
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem('runecore_users', JSON.stringify(users));
}

// Get current session
function getCurrentSession() {
    return JSON.parse(localStorage.getItem('runecore_session')) || null;
}

// Save session
function saveSession(session) {
    localStorage.setItem('runecore_session', JSON.stringify(session));
}

// Clear session
function clearSession() {
    localStorage.removeItem('runecore_session');
}

// Register new user
function registerUser(email, password, username) {
    // Validate inputs
    if (!email || !password || !username) {
        return { success: false, error: 'All fields are required' };
    }

    if (!isValidEmail(email)) {
        return { success: false, error: 'Invalid email format' };
    }

    if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters' };
    }

    if (username.length < 2) {
        return { success: false, error: 'Username must be at least 2 characters' };
    }

    const users = getAllUsers();

    // Check if email already exists
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'Email already registered' };
    }

    // Create new user
    const newUser = {
        userId: 'U-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        email: email.toLowerCase(),
        password: simpleHash(password),
        username: username,
        createdAt: new Date().toISOString(),
        gravatarUrl: getGravatarUrl(email)
    };

    users.push(newUser);
    saveUsers(users);

    // Auto login
    const session = {
        userId: newUser.userId,
        email: newUser.email,
        username: newUser.username,
        gravatarUrl: newUser.gravatarUrl,
        loggedIn: true
    };
    saveSession(session);

    return { success: true, user: session };
}

// Login user
function loginUser(email, password) {
    if (!email || !password) {
        return { success: false, error: 'Email and password are required' };
    }

    const users = getAllUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
        return { success: false, error: 'Invalid email or password' };
    }

    if (user.password !== simpleHash(password)) {
        return { success: false, error: 'Invalid email or password' };
    }

    // Create session
    const session = {
        userId: user.userId,
        email: user.email,
        username: user.username,
        gravatarUrl: user.gravatarUrl,
        loggedIn: true
    };
    saveSession(session);

    return { success: true, user: session };
}

// Logout user
function logoutUser() {
    clearSession();
    return { success: true };
}

// Delete user (New function for fixes)
function deleteUser(email) {
    let users = getAllUsers();
    users = users.filter(u => u.email.toLowerCase() !== email.toLowerCase());
    saveUsers(users);

    // If deleted user was logged in, logout
    const session = getCurrentSession();
    if (session && session.email.toLowerCase() === email.toLowerCase()) {
        logoutUser();
    }
    return { success: true };
}

// Global Force Clear (For debugging)
window.forceClear = function () {
    localStorage.clear();
    alert('All data cleared! Page will reload.');
    location.reload();
};

// Check if user is logged in
function isLoggedIn() {
    const session = getCurrentSession();
    return session && session.loggedIn;
}

// Get logged in user
function getLoggedInUser() {
    return getCurrentSession();
}

// Get user order statistics
function getUserOrderStats(userId) {
    const tickets = JSON.parse(localStorage.getItem('runecore_tickets')) || [];
    const userTickets = tickets.filter(t => t.userId === userId);

    return {
        total: userTickets.length,
        pending: userTickets.filter(t => t.status === 'Pending').length,
        inProgress: userTickets.filter(t => t.status === 'In Progress').length,
        completed: userTickets.filter(t => t.status === 'Completed').length,
        orders: userTickets
    };
}

// Update UI based on login status
function updateAuthUI() {
    const session = getCurrentSession();
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const userProfileBtn = document.getElementById('userProfileBtn');
    const navMyTickets = document.getElementById('navMyTickets');

    if (session && session.loggedIn) {
        // Hide login/signup buttons
        if (signupBtn) signupBtn.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'none';

        // Show profile button
        if (userProfileBtn) {
            userProfileBtn.style.display = 'flex';
            const profileAvatar = userProfileBtn.querySelector('.profile-avatar');
            const profileName = userProfileBtn.querySelector('.profile-name');
            if (profileAvatar) profileAvatar.src = session.gravatarUrl;
            if (profileName) profileName.textContent = session.username;
        }

        // Show My Tickets
        if (navMyTickets) navMyTickets.style.display = 'block';
    } else {
        // Show login/signup buttons
        if (signupBtn) signupBtn.style.display = 'flex';
        if (loginBtn) loginBtn.style.display = 'flex';

        // Hide profile button
        if (userProfileBtn) userProfileBtn.style.display = 'none';

        // Hide My Tickets
        if (navMyTickets) navMyTickets.style.display = 'none';
    }
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();

    // Sign Up Button Click
    const signupBtn = document.getElementById('signupBtn');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            const modal = document.getElementById('signupModal');
            if (modal) {
                modal.style.display = 'flex';
                setTimeout(() => modal.style.opacity = '1', 10);
            }
        });
    }

    // Login Button Click
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const modal = document.getElementById('loginModal');
            if (modal) {
                modal.style.display = 'flex';
                setTimeout(() => modal.style.opacity = '1', 10);
            }
        });
    }

    // Close modals
    const closeSignupModal = document.getElementById('closeSignupModal');
    if (closeSignupModal) {
        closeSignupModal.addEventListener('click', () => {
            document.getElementById('signupModal').style.display = 'none';
        });
    }

    const closeLoginModal = document.getElementById('closeLoginModal');
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => {
            document.getElementById('loginModal').style.display = 'none';
        });
    }

    // Sign Up Form Submit
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('signupUsername').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;

            const result = registerUser(email, password, username);
            const errorMsg = document.getElementById('signupError');

            if (result.success) {
                document.getElementById('signupModal').style.display = 'none';
                updateAuthUI();
                successToast('Account created successfully! Welcome ' + username, 'Welcome to VortexRune Elite!');
                signupForm.reset();
            } else {
                if (errorMsg) {
                    errorMsg.textContent = result.error;
                    errorMsg.style.display = 'block';
                }
            }
        });
    }

    // Login Form Submit
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // TRIM INPUTS TO FIX SPACE ISSUES
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            const result = loginUser(email, password);
            const errorMsg = document.getElementById('loginError');

            if (result.success) {
                document.getElementById('loginModal').style.display = 'none';
                updateAuthUI();
                successToast('Welcome back, ' + result.user.username + '!', 'Login Successful');
                loginForm.reset();
            } else {
                if (errorMsg) {
                    // Show error with RESET option if account exists but password wrong
                    if (result.error === 'Invalid email or password') {
                        errorMsg.innerHTML = `${result.error}. <br><a href="#" id="forceResetBtn" style="color: #ff3b3b; text-decoration: underline; font-weight: bold;">Reset this account?</a>`;

                        // Add listener to new reset button
                        setTimeout(() => {
                            const resetBtn = document.getElementById('forceResetBtn');
                            if (resetBtn) {
                                resetBtn.addEventListener('click', (e) => {
                                    e.preventDefault();

                                    // Show Premium Delete Modal instead of confirm
                                    const deleteModal = document.getElementById('deleteConfirmModal');
                                    const emailDisplay = document.getElementById('deleteEmailDisplay');
                                    const confirmDeleteBtn = document.getElementById('confirmDelete');
                                    const cancelDeleteBtn = document.getElementById('cancelDelete');

                                    if (deleteModal) {
                                        if (emailDisplay) emailDisplay.textContent = email;
                                        deleteModal.style.display = 'flex';
                                        setTimeout(() => deleteModal.style.opacity = '1', 10);

                                        // Handle Confirm Delete
                                        const handleConfirm = () => {
                                            deleteUser(email);

                                            // Update UI
                                            document.getElementById('loginModal').style.display = 'none';
                                            deleteModal.style.display = 'none';
                                            deleteModal.style.opacity = '0';

                                            // Show Success & Open Signup
                                            successToast('Account reset successfully. Please Sign Up again.', 'System Reset');

                                            setTimeout(() => {
                                                document.getElementById('signupModal').style.display = 'flex';
                                                setTimeout(() => document.getElementById('signupModal').style.opacity = '1', 50);
                                                const signupEmailInput = document.getElementById('signupEmail');
                                                if (signupEmailInput) signupEmailInput.value = email;
                                            }, 1000);

                                            // Cleanup listeners to avoid multiple firings
                                            confirmDeleteBtn.removeEventListener('click', handleConfirm);
                                        };

                                        // Handle Cancel
                                        const handleCancel = () => {
                                            deleteModal.style.display = 'none';
                                            deleteModal.style.opacity = '0';
                                            confirmDeleteBtn.removeEventListener('click', handleConfirm);
                                            cancelDeleteBtn.removeEventListener('click', handleCancel);
                                        };

                                        confirmDeleteBtn.addEventListener('click', handleConfirm);
                                        cancelDeleteBtn.addEventListener('click', handleCancel);
                                    }
                                });
                            }
                        }, 100);
                    } else {
                        errorMsg.textContent = result.error;
                    }
                    errorMsg.style.display = 'block';
                }
            }
        });
    }

    // Profile Button Click (Logout) - Premium Modal
    const userProfileBtn = document.getElementById('userProfileBtn');
    if (userProfileBtn) {
        userProfileBtn.addEventListener('click', () => {
            const logoutModal = document.getElementById('logoutConfirmModal');
            if (logoutModal) {
                logoutModal.style.display = 'flex';
                setTimeout(() => logoutModal.style.opacity = '1', 10);
            }
        });
    }

    // Logout Modal Actions
    const cancelLogout = document.getElementById('cancelLogout');
    const confirmLogout = document.getElementById('confirmLogout');
    const logoutModal = document.getElementById('logoutConfirmModal');

    if (cancelLogout) {
        cancelLogout.addEventListener('click', () => {
            if (logoutModal) {
                logoutModal.style.display = 'none';
                logoutModal.style.opacity = '0';
            }
        });
    }

    if (confirmLogout) {
        confirmLogout.addEventListener('click', () => {
            logoutUser();
            updateAuthUI();
            if (logoutModal) {
                logoutModal.style.display = 'none';
                logoutModal.style.opacity = '0';
            }
            infoToast('You have been logged out successfully', 'Goodbye!');
        });
    }
});
