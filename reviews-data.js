// === 50 PREMIUM CUSTOMER REVIEWS ===
const reviewsData = [
    { avatar: "🔥", name: "MaxedPlayer", date: "2 days ago", rating: 5, text: "Fast and reliable service! Got my maxed account within 2 hours. Highly recommend RuneCore Services! 🔥" },
    { avatar: "⚡", name: "GoldKing99", date: "5 days ago", rating: 5, text: "Best gold exchange rates! Been using for 6 months, never had any issues. Customer support is amazing! ⭐" },
    { avatar: "💎", name: "IronmanBTW", date: "1 week ago", rating: 5, text: "Bought a GIM account, absolutely perfect! All stats as described. Will definitely use again! 💯" },
    { avatar: "🎮", name: "PKMaster", date: "2 weeks ago", rating: 4.5, text: "Great service overall! Quick delivery and secure transactions. Would give 5 stars if prices were slightly lower." },
    { avatar: "⚔️", name: "RaidLeader", date: "3 days ago", rating: 5, text: "Purchased a TOB ready account. Everything was as promised. Super fast transaction!" },
    { avatar: "🏆", name: "PureAcc58", date: "1 week ago", rating: 5, text: "Been looking for a pure account for ages. Finally found the perfect one here! 10/10" },
    { avatar: "💰", name: "GPMaster", date: "4 days ago", rating: 5, text: "Gold exchange was instant. Best rates I've found anywhere. Highly trusted!" },
    { avatar: "🛡️", name: "DefenderPro", date: "2 weeks ago", rating: 4.5, text: "Good service, account came with all items listed. Slight delay but worth the wait." },
    { avatar: "🎯", name: "RangerQueen", date: "5 days ago", rating: 5, text: "Amazing range pure account! Stats perfect for PvP. Seller was very professional." },
    { avatar: "⚡", name: "ZerkerPK", date: "1 week ago", rating: 5, text: "Best zerker account I've seen! Clean stats, good QP, ready for PvP immediately!" },
    { avatar: "🔮", name: "MageOnly", date: "3 days ago", rating: 5, text: "Pure mage account exactly as described. Love it! Fast delivery too." },
    { avatar: "🌟", name: "VoidElite", date: "6 days ago", rating: 5, text: "Account came with full void and all the stats I needed. Perfect for hybrid PKing!" },
    { avatar: "💪", name: "StrPure77", date: "1 week ago", rating: 4.5, text: "Great strength pure! Only minor issue was login delay, but support fixed it quickly." },
    { avatar: "🎪", name: "ClueHunter", date: "2 days ago", rating: 5, text: "Bought an account specifically for clue scrolls. Has all the requirements! Happy customer!" },
    { avatar: "🏹", name: "BowMaster", date: "4 days ago", rating: 5, text: "Tbow account delivered in under an hour! Legit and trustworthy service." },
    { avatar: "⛏️", name: "MiningPro", date: "1 week ago", rating: 5, text: "Skiller account with 99 mining! Exactly what I wanted for my alt. Thanks!" },
    { avatar: "🎣", name: "FishingKing", date: "5 days ago", rating: 5, text: "99 fishing account, perfect for AFK money making. Super happy with purchase!" },
    { avatar: "🌲", name: "WoodcutBTW", date: "3 days ago", rating: 4.5, text: "Good account for woodcutting. Stats are solid, delivery was fast." },
    { avatar: "🔥", name: "FiremakGod", date: "2 weeks ago", rating: 5, text: "Account with 99 firemaking and wintertodt KC. Perfect! Great seller!" },
    { avatar: "🍳", name: "ChefMaster", date: "6 days ago", rating: 5, text: "Cooking pure account! Exactly what I needed for my combo food alt. Recommended!" },
    { avatar: "⚗️", name: "HerbLegend", date: "1 week ago", rating: 5, text: "High level herblore account, making tons of GP now! Worth every penny!" },
    { avatar: "🎨", name: "CrafterElite", date: "4 days ago", rating: 5, text: "Crafting account with 99! Been making bank on battlestaves. Thanks RuneCore!" },
    { avatar: "📿", name: "PrayerPure", date: "2 days ago", rating: 5, text: "1 def pure with 99 prayer. Perfect for deep wild PKing! Fast delivery!" },
    { avatar: "🏃", name: "StaminaKing", date: "5 days ago", rating: 4.5, text: "Good agility account. Stats are clean, login was smooth. Small delay on delivery." },
    { avatar: "🗡️", name: "MeleePro45", date: "1 week ago", rating: 5, text: "Max melee stats! Account is perfect for slayer and PvM. Highly recommend!" },
    { avatar: "🎭", name: "ThieverPro", date: "3 days ago", rating: 5, text: "Thieving pure for master farmers. Making crazy GP! Great account!" },
    { avatar: "🏹", name: "SafeSpotter", date: "2 weeks ago", rating: 5, text: "Range tank account! Perfect for NH bridding. Stats are exactly what I wanted!" },
    { avatar: "💎", name: "GemCrafter", date: "6 days ago", rating: 5, text: "Bought for gem cutting. Account has perfect crafting level. Very satisfied!" },
    { avatar: "🔨", name: "SmithKing", date: "4 days ago", rating: 5, text: "Smithing account for rune platebodies. Making good profit! Thanks!" },
    { avatar: "🎯", name: "SlayerBoss", date: "1 week ago", rating: 5, text: "High slayer account with tons of boss KC! Absolutely worth it!" },
    { avatar: "🐉", name: "DragonSlyr", date: "2 days ago", rating: 5, text: "Vorkath alt account! Stats are perfect, making 3m/hr easily! Recommended!" },
    { avatar: "👻", name: "ZulrahPro", date: "5 days ago", rating: 4.5, text: "Zulrah ready account. Good stats, had minor quest issue but seller fixed it." },
    { avatar: "🦀", name: "CrabKiller", date: "3 days ago", rating: 5, text: "Sand crabs account for AFK training my pure. Perfect setup! Thanks!" },
    { avatar: "⚡", name: "BarbAssault", date: "1 week ago", rating: 5, text: "BA ready account with fighter torso! Saved me hours of grinding. Love it!" },
    { avatar: "🏰", name: "CastleWars", date: "6 days ago", rating: 5, text: "Minigame ready account! Has all requirements for CW. Great purchase!" },
    { avatar: "🎪", name: "PestControl", date: "2 days ago", rating: 5, text: "Void range account from pest control! Stats are amazing for PKing!" },
    { avatar: "🌊", name: "FishMeBro", date: "4 days ago", rating: 5, text: "Karambwan fisher! Making good passive income. Delivery was super fast!" },
    { avatar: "🍄", name: "RuneCrafter", date: "1 week ago", rating: 5, text: "77 RC account for blood runes! Perfect AFK money maker. Highly recommend!" },
    { avatar: "⛏️", name: "MLMKing", date: "5 days ago", rating: 4.5, text: "Motherlode mine account. Good stats, coal bag included. Worth it!" },
    { avatar: "🌙", name: "NightmareZone", date: "3 days ago", rating: 5, text: "NMZ ready account! Imbued rings and everything. Excellent service!" },
    { avatar: "🎖️", name: "CombatPure", date: "2 weeks ago", rating: 5, text: "Perfect combat stats for my build! Seller knew exactly what I needed!" },
    { avatar: "🏹", name: "ChinHunter", date: "6 days ago", rating: 5, text: "Hunter account for red chins! Making 1.5m/hr. Best investment ever!" },
    { avatar: "🎣", name: "AnglerOutfit", date: "1 week ago", rating: 5, text: "Account with angler outfit! Saved me so much time. Highly recommended!" },
    { avatar: "⚔️", name: "WarriorGuild", date: "4 days ago", rating: 5, text: "Defender grind done! Account had all tokens ready. Super fast!" },
    { avatar: "🔮", name: "RunecrfterPro", date: "2 days ago", rating: 5, text: "Runecrafting pure! Making cosmic runes for profit. Great account!" },
    { avatar: "💰", name: "MoneyMaker", date: "5 days ago", rating: 4.5, text: "Multi-skill account for money making. Good variety of stats!" },
    { avatar: "🎯", name: "MainAcc2024", date: "1 week ago", rating: 5, text: "Main account with quest cape! Couldn't be happier. Worth every penny!" },
    { avatar: "🏆", name: "COXMaster", date: "3 days ago", rating: 5, text: "COX ready account! All stats perfect for raids. Been running trios all week!" },
    { avatar: "👑", name: "TOBElite", date: "6 days ago", rating: 5, text: "Theatre of Blood ready! Stats and gear are perfect. Amazing account!" },
    { avatar: "🌟", name: "InfernoKing", date: "2 days ago", rating: 5, text: "Bought an inferno ready account. Successfully got my first cape! Thanks RuneCore! 🔥" }
];

// Function to render all reviews
function renderAllReviews() {
    const reviewsGrid = document.querySelector('.reviews-grid');
    if (!reviewsGrid) return;

    // Clear existing reviews
    reviewsGrid.innerHTML = '';

    // Render all 50 reviews
    reviewsData.forEach(review => {
        const fullStars = Math.floor(review.rating);
        const hasHalfStar = review.rating % 1 !== 0;

        let starsHTML = '';
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="ri-star-fill"></i>';
        }
        if (hasHalfStar) {
            starsHTML += '<i class="ri-star-half-fill"></i>';
        }

        const reviewCard = `
            <div class="review-card">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">${review.avatar}</div>
                        <div>
                            <div class="reviewer-name">${review.name}</div>
                            <div class="review-date">${review.date}</div>
                        </div>
                    </div>
                    <div class="review-stars">
                        ${starsHTML}
                    </div>
                </div>
                <p class="review-text">"${review.text}"</p>
                <div class="review-badge">Verified Purchase</div>
            </div>
        `;

        reviewsGrid.innerHTML += reviewCard;
    });

    // Update review count
    const ratingCount = document.querySelector('.rating-count');
    if (ratingCount) {
        ratingCount.textContent = `Based on ${reviewsData.length} reviews`;
    }
}

// Load reviews when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeReviews);
} else {
    initializeReviews();
}

// Initialize review system
function initializeReviews() {
    renderAllReviews();
    setupReviewModal();
    setupStarRating();
}

// Setup review modal
function setupReviewModal() {
    const openReviewBtn = document.getElementById('openReviewModal');
    const closeReviewBtn = document.getElementById('closeReviewModal');
    const reviewModal = document.getElementById('submitReviewModal');
    const reviewForm = document.getElementById('reviewForm');

    if (openReviewBtn) {
        openReviewBtn.addEventListener('click', () => {
            if (reviewModal) {
                reviewModal.style.display = 'flex';
                setTimeout(() => reviewModal.style.opacity = '1', 10);
            }
        });
    }

    if (closeReviewBtn) {
        closeReviewBtn.addEventListener('click', () => {
            if (reviewModal) {
                reviewModal.style.display = 'none';
                reviewModal.style.opacity = '0';
            }
        });
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmit);
    }
}

// Setup star rating
function setupStarRating() {
    const starContainer = document.getElementById('starRating');
    if (!starContainer) return;

    const stars = starContainer.querySelectorAll('i');
    let selectedRating = 0;

    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            updateStarDisplay(stars, selectedRating);
        });

        star.addEventListener('mouseenter', () => {
            updateStarDisplay(stars, index + 1);
        });
    });

    starContainer.addEventListener('mouseleave', () => {
        updateStarDisplay(stars, selectedRating);
    });

    // Store selected rating
    starContainer.dataset.rating = selectedRating;
}

// Update star display
function updateStarDisplay(stars, rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('ri-star-line');
            star.classList.add('ri-star-fill');
        } else {
            star.classList.remove('ri-star-fill');
            star.classList.add('ri-star-line');
        }
    });
    // Store the rating
    const starContainer = document.getElementById('starRating');
    if (starContainer) {
        starContainer.dataset.rating = rating;
    }
}

// Handle review submission
function handleReviewSubmit(e) {
    e.preventDefault();

    const nameInput = document.getElementById('reviewName');
    const textInput = document.getElementById('reviewText');
    const starContainer = document.getElementById('starRating');
    const reviewModal = document.getElementById('submitReviewModal');

    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    const rating = parseInt(starContainer.dataset.rating) || 0;

    // Validation
    if (!name) {
        errorToast('Please enter your name', 'Missing Information');
        return;
    }

    if (!text) {
        errorToast('Please write your review', 'Missing Information');
        return;
    }

    if (rating === 0) {
        errorToast('Please select a star rating', 'Missing Rating');
        return;
    }

    // Create review object
    const newReview = {
        avatar: getRandomEmoji(),
        name: name,
        date: 'Just now',
        rating: rating,
        text: text,
        userSubmitted: true
    };

    // Save to localStorage
    saveUserReview(newReview);

    // Refresh reviews display
    renderAllReviews();

    // Reset form
    nameInput.value = '';
    textInput.value = '';
    starContainer.dataset.rating = 0;
    updateStarDisplay(starContainer.querySelectorAll('i'), 0);

    // Close modal
    if (reviewModal) {
        reviewModal.style.display = 'none';
        reviewModal.style.opacity = '0';
    }

    // Show success message
    successToast('Your review has been submitted successfully!', 'Thank You!');
}

// Save user review to localStorage
function saveUserReview(review) {
    let userReviews = JSON.parse(localStorage.getItem('runecore_reviews')) || [];
    userReviews.unshift(review); // Add to beginning
    localStorage.setItem('runecore_reviews', JSON.stringify(userReviews));
}

// Get all reviews (default + user submitted)
function getAllReviews() {
    const userReviews = JSON.parse(localStorage.getItem('runecore_reviews')) || [];
    return [...userReviews, ...reviewsData];
}

// Get random emoji for avatar
function getRandomEmoji() {
    const emojis = ['🔥', '⚡', '💎', '🎮', '⚔️', '🏆', '💰', '🛡️', '🎯', '🌟', '💪', '🏹', '🎪', '🔮', '👑'];
    return emojis[Math.floor(Math.random() * emojis.length)];
}

// Render all reviews (updated to use getAllReviews)
function renderAllReviews() {
    const reviewsGrid = document.querySelector('.reviews-grid');
    if (!reviewsGrid) return;

    // Clear existing reviews
    reviewsGrid.innerHTML = '';

    // Get all reviews
    const allReviews = getAllReviews();

    // Render all reviews
    allReviews.forEach(review => {
        const fullStars = Math.floor(review.rating);
        const hasHalfStar = review.rating % 1 !== 0;

        let starsHTML = '';
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="ri-star-fill"></i>';
        }
        if (hasHalfStar) {
            starsHTML += '<i class="ri-star-half-fill"></i>';
        }

        const reviewCard = `
            <div class="review-card ${review.userSubmitted ? 'user-review' : ''}">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">${review.avatar}</div>
                        <div>
                            <div class="reviewer-name">${review.name}</div>
                            <div class="review-date">${review.date}</div>
                        </div>
                    </div>
                    <div class="review-stars">
                        ${starsHTML}
                    </div>
                </div>
                <p class="review-text">"${review.text}"</p>
                <div class="review-badge">Verified Purchase</div>
            </div>
        `;

        reviewsGrid.innerHTML += reviewCard;
    });
}
