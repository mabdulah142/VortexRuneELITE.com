# 🎮 RuneCore Services - Premium OSRS Services Website

A stunning, feature-rich OSRS (Old School RuneScape) services website with modern design, authentication, admin dashboard, and ticket management system.

## ✨ Features

### 🎨 **Premium Design**
- Modern glassmorphism UI with RGB border animations
- Dark theme with purple/pink gradient accents
- Smooth animations and transitions
- Auto-hiding navigation bar
- Responsive design

### 🔐 **Authentication System**
- User registration with email/password
- Login/Logout functionality
- Session management with localStorage
- User profile display in navbar

### 👨‍💼 **Admin Dashboard**
- Secure admin access (Password: `LKCG`)
- Service management (Add/Edit/Delete)
- Ticket & order management
- Real-time chat with customers
- Status tracking (Pending/In Progress/Completed)

### 🎫 **Ticket System**
- Users can submit service requests
- Fill in RSN, Discord, account type, stats, payment method
- Chat functionality between admin and customers
- "My Tickets" view for users to track their orders
- Real-time status updates

### 🛠️ **Service Categories**
1. **Top Services** - Infernal Cape, Fire Cape, Quest Services, etc.
2. **Premium Accounts** - Maxed accounts, PKing accounts, etc.
3. **GIM Trades** - Group Ironman item trading
4. **Gold Exchange** - OSRS GP buy/sell rates

### 💬 **Interactive Features**
- Toast notifications for user feedback
- Image lightbox gallery for service images
- Multi-image upload support
- Quantity selector for orders
- Customer reviews section
- Explosion effects on coins/runes

## 📁 Project Structure

```
void-chromosphere/
├── index.html                 # Main HTML file
├── style.css                  # Main stylesheet
├── script.js                  # Main JavaScript logic
├── auth.js                    # Authentication system
├── auth-styles.css            # Auth modal styles
├── nav-autohide.js            # Auto-hide navigation
├── services-layout.css        # Services grid layout
├── reviews-styles.css         # Reviews section styles
├── reviews-data.js            # Reviews functionality
├── toast-notifications.css    # Toast notification styles
├── toast-notifications.js     # Toast notification logic
├── runecore-banner.jpg        # Banner image
└── README.md                  # This file
```

## 🚀 How to Use

### For Regular Users:

1. **Open the Website**
   - Simply open `index.html` in a web browser
   - Welcome popup will appear with service info

2. **Create an Account**
   - Click "Sign Up" in the navbar
   - Enter username, email, and password
   - Click "Create Account"

3. **Login**
   - Click "Login" in navbar
   - Enter your email and password
   - Your profile will appear in the navbar

4. **Browse Services**
   - Scroll down to view different service categories
   - Click on services to see more details
   - Select quantity and click "Order Now"

5. **Submit a Ticket**
   - Fill in the order form with:
     - Your RSN (RuneScape Name)
     - Discord ID
     - Account Type
     - Current Stats
     - Payment Method
     - Any extra notes
   - Click "Submit Request"

6. **Track Your Orders**
   - Click "My Tickets" in navbar
   - View status of your orders
   - Click "View Details" to chat with admin

### For Admins:

1. **Access Admin Panel**
   - Click "Admin Access" in navbar (or "Private Access" in welcome popup)
   - Enter password: password
   - You'll be redirected to the admin dashboard

2. **Manage Services** (Services Management Tab)
   - Click "Add Service" to add regular services
   - Click "Add Account" to add premium accounts
   - Click "Add GIM Trade" to add GIM items
   - Click "Add Gold Logic" to add gold rates
   - Upload multiple images for each item
   - Set name and price
   - Click "Save Service"

3. **Manage Tickets** (Tickets & Orders Tab)
   - View all submitted tickets
   - Change status using dropdown (Pending/In Progress/Completed)
   - Click "View" to open chat with customer
   - Click delete button to remove tickets

4. **Chat with Customers**
   - Click "View" on any ticket
   - Type message and press Send or Enter
   - Messages show read/delivered status
   - Close chat when done

5. **Logout**
   - Click "Logout" button in top-right corner

## 🎨 Customization

### Change Admin Password
Edit in `script.js` (line 54):
```javascript
if (password === 'password') {  // Change 'password' to your password
```

### Change Colors
Edit CSS variables in `style.css` (lines 1-16):
```css
:root {
    --primary-gold: #FFD700;
    --accent-red: #ff3b3b;
    /* etc. */
}
```

### Update Banner Image
Replace `runecore-banner.jpg` with your own image

### Modify Social Links
Edit in `index.html` (lines 69-83):
```html
<a href="https://discord.gg/YOUR_INVITE">Discord</a>
<a href="https://chat.whatsapp.com/YOUR_LINK">WhatsApp</a>
<a href="mailto:YOUR_EMAIL">Email</a>
```

## 💾 Data Storage

All data is stored in browser's **localStorage**:
- `runecore_items` - Services, accounts, GIM trades, gold rates
- `runecore_tickets` - All customer orders/tickets
- `runecore_chats` - Chat messages between admin and customers
- `runecore_my_ids` - User's ticket IDs
- `runecore_session` - Current login session
- `runecore_users` - Registered user accounts

**Note**: Data persists in the browser but will be lost if localStorage is cleared.

## 🛡️ Security Notes

- This is a **client-side only** application
- All data is stored locally in the browser
- For production use, you should:
  - Implement a backend server (Node.js, PHP, etc.)
  - Use a proper database (MongoDB, MySQL, etc.)
  - Add real authentication with JWT tokens
  - Implement server-side validation
  - Use HTTPS for secure connections

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 🐛 Troubleshooting

**Services not showing?**
- Make sure you've added services via admin panel first

**Can't login?**
- Clear browser cache and try again
- Make sure you registered first

**Images not uploading?**
- Only image files are supported
- Check browser console for errors

**Admin panel not opening?**
- Make sure password is correct: `LKCG`
- Try refreshing the page

## 📄 License

This project is free to use for personal and commercial purposes.

## 🤝 Credits

- **Design**: Premium gaming UI inspired by modern web design trends
- **Icons**: RemixIcon
- **Fonts**: Google Fonts (Outfit)

## 📞 Support

For questions or issues, contact:
- **Discord**: Your Discord Server
- **WhatsApp**: Your WhatsApp
- **Email**: fakharhayyat516@gmail.com

---

Made with ❤️ for the OSRS community

