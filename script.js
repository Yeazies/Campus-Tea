// State Management
const state = {
    user: {
        id: 'u1',
        name: 'GuestUser',
        balance: 500,
        reputation: 1,
    },
    feed: [],
    trending: [
        { id: 1, title: 'Exam Leak Rumors', tag: 'Academics', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80' },
        { id: 2, title: 'Secret Roof Party', tag: 'Events', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400&q=80' },
        { id: 3, title: 'The Dean\'s New Car', tag: 'Admin', image: 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=400&q=80' },
        { id: 4, title: 'Cafeteria Poisoning?', tag: 'Health', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80' }
    ],
    movies: [
        { id: 'm1', title: 'Cyber Dystopia', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=300&q=80', rating: '4.8', price: 120, time: '7:00 PM' },
        { id: 'm2', title: 'Neon Hearts', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=300&q=80', rating: '4.5', price: 110, time: '9:30 PM' },
        { id: 'm3', title: 'The Glitch', poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=300&q=80', rating: '4.2', price: 90, time: '5:15 PM' }
    ],
    food: [
        { id: 'f1', name: 'Spicy Ramen', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=200&q=80', price: 150, desc: 'Hot & Spicy with extra egg' },
        { id: 'f2', name: 'Boba Tea', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=200&q=80', price: 80, desc: 'Brown Sugar Milk Tea' },
        { id: 'f3', name: 'Gourmet Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80', price: 120, desc: 'Angus Beef with Swiss Cheese' }
    ],
    rewards: [
        { id: 'r1', title: 'Free Coffee', cost: 100, color: '#6C63FF' },
        { id: 'r2', title: 'Gym Pass (1 Day)', cost: 250, color: '#FF2E93' },
        { id: 'r3', title: 'Library Fine Waiver', cost: 500, color: '#00F0FF' }
    ]
};

// DOM Elements
const feedContainer = document.getElementById('feed-container');
const trendingContainer = document.getElementById('trending-widgets');
const balanceEl = document.getElementById('header-balance');
const spillModal = document.getElementById('spill-modal');
const headerAd = document.getElementById('header-ad');

// Views
function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(`view-${viewName}`);
    if (target) {
        target.style.display = 'block';
        setTimeout(() => target.classList.add('active'), 10);
    }
}

// --- Utils ---

function getFormattedDate() {
    const now = new Date();
    const options = { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    return now.toLocaleDateString('en-US', options);
}

function updateBalance(amount) {
    state.user.balance += amount; // Amount is negative for spending
    balanceEl.innerText = state.user.balance;
    // Animation effect
    balanceEl.style.transform = 'scale(1.2)';
    balanceEl.style.color = amount > 0 ? '#00FF00' : '#FF0000';
    setTimeout(() => {
        balanceEl.style.transform = 'scale(1)';
        balanceEl.style.color = '';
    }, 300);
}

// --- Generators ---

function generateGossipItem() {
    const authors = [
        { name: 'AnonStudent', color: '#FF2E93' },
        { name: 'LibraryGhost', color: '#6C63FF' },
        { name: 'FratInsider', color: '#00F0FF' },
        { name: 'CampusQueen', color: '#FFD700' },
        { name: 'TheObserver', color: '#FFFFFF' }
    ];

    const headlines = [
        'Did you see who was crying in the library?',
        'Prof. Miller is definitely failing everyone.',
        'There is a secret tunnel under the gym.',
        'Who set off the fire alarm at 3 AM?',
        'The new coffee machine is broken ALREADY.',
        'Exam answers are circulating on Discord.',
        'Saw the Dean arguing with a squirrel.',
        'Weekend party location changed to the old warehouse.',
    ];

    const bodies = [
        'I swear I saw it happen. It was intense. Avoiding that area for a while.',
        'Just overheard it in the hallway. This is going to be a disaster for finals.',
        'My roommate told me. Don\'t tell anyone I said this.',
        'Literally shaking right now. Why does this always happen during midterms?',
        'If this is true, I\'m transferring immediately.',
        'Can confirm. Saw the email myself.',
        '100% real. I have photos but I can\'t post them yet.'
    ];

    const author = authors[Math.floor(Math.random() * authors.length)];
    const title = headlines[Math.floor(Math.random() * headlines.length)];
    const body = bodies[Math.floor(Math.random() * bodies.length)];

    return {
        id: Math.random().toString(36).substr(2, 9),
        author: author,
        title: title,
        content: body,
        timestamp: getFormattedDate(),
        likes: Math.floor(Math.random() * 50),
        views: Math.floor(Math.random() * 200)
    };
}

// --- Renderers ---

function renderTrending() {
    trendingContainer.innerHTML = state.trending.map(item => `
        <div class="widget-card" style="background-image: url('${item.image}')">
            <div class="widget-content">
                <span class="widget-tag">${item.tag}</span>
                <div class="widget-title">${item.title}</div>
            </div>
        </div>
    `).join('');
}

function createGossipCard(item) {
    const div = document.createElement('div');
    div.className = 'gossip-card';
    div.innerHTML = `
        <div class="card-header">
            <div class="author-info">
                <div class="author-avatar" style="color: ${item.author.color}; background: rgba(255,255,255,0.05)">
                    <span class="material-icons-round">account_circle</span>
                </div>
                <div class="author-meta">
                    <h4>${item.author.name}</h4>
                    <span>${item.timestamp}</span>
                </div>
            </div>
            <div class="more-opt">
                <span class="material-icons-round" style="color:var(--text-muted)">more_horiz</span>
            </div>
        </div>
        <div class="card-body">
            <h3 class="card-title">${item.title}</h3>
            <p class="card-text">${item.content}</p>
        </div>
        <div class="card-footer">
            <div class="interaction" onclick="this.classList.toggle('liked'); this.querySelector('span:last-child').innerText = parseInt(this.querySelector('span:last-child').innerText) + 1">
                <span class="material-icons-round">favorite_border</span>
                <span>${item.likes}</span>
            </div>
            <div class="interaction">
                <span class="material-icons-round">chat_bubble_outline</span>
                <span>Discuss</span>
            </div>
            <div class="interaction">
                <span class="material-icons-round">share</span>
                <span>Share</span>
            </div>
        </div>
    `;
    return div;
}

function addGossipToFeed() {
    const item = generateGossipItem();
    state.feed.unshift(item);

    const card = createGossipCard(item);
    feedContainer.prepend(card);

    if (feedContainer.children.length > 50) {
        feedContainer.lastElementChild.remove();
    }
}

// --- Services Rendering ---

function renderMovies() {
    const grid = document.getElementById('movies-grid');
    grid.innerHTML = state.movies.map(m => `
        <div class="movie-card">
            <img src="${m.poster}" class="movie-poster">
            <div class="movie-info">
                <div style="font-weight:700; margin-bottom:5px">${m.title}</div>
                <div style="font-size:0.8rem; color:var(--text-muted)">${m.time} • ⭐${m.rating}</div>
                <button class="buy-btn" onclick="buyService('Ticket: ${m.title}', ${m.price})">Book (${m.price})</button>
            </div>
        </div>
    `).join('');
}

function renderFood() {
    const list = document.getElementById('food-list');
    list.innerHTML = state.food.map(f => `
        <div class="food-item">
            <img src="${f.image}">
            <div class="food-details">
                <div style="font-weight:700">${f.name}</div>
                <div style="font-size:0.8rem; color:var(--text-muted)">${f.desc}</div>
                <div style="margin-top:5px; color:var(--secondary); font-weight:600">${f.price} PTS</div>
            </div>
            <button class="buy-btn" style="width:auto; margin:0" onclick="buyService('Order: ${f.name}', ${f.price})">Add</button>
        </div>
    `).join('');
}

function renderRewards() {
    const grid = document.getElementById('rewards-grid');
    grid.innerHTML = state.rewards.map(r => `
        <div class="reward-card">
            <div>
                <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px; margin-bottom:10px; opacity:0.7">Reward</div>
                <div style="font-size:1.5rem; font-weight:700; line-height:1.2">${r.title}</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:end">
                <div style="font-size:1.2rem; font-weight:700; color:${r.color}">${r.cost} PTS</div>
                <button class="buy-btn" style="width:auto; background:white; color:black; margin:0" onclick="buyService('Claim: ${r.title}', ${r.cost})">Claim</button>
            </div>
        </div>
    `).join('');
}

// --- Actions ---

window.buyService = (itemName, price) => {
    if (state.user.balance >= price) {
        if (confirm(`Purchase ${itemName} for ${price} PTS?`)) {
            updateBalance(-price);
            alert('Purchase Successful! Check "Alerts" for your ticket/voucher.');
        }
    } else {
        alert('Insufficient Balance!');
    }
};

// Spill Modal
document.getElementById('spill-btn').addEventListener('click', () => {
    spillModal.classList.add('open');
});

document.querySelector('.close-modal').addEventListener('click', () => {
    spillModal.classList.remove('open');
});

document.getElementById('submit-spill').addEventListener('click', () => {
    const titleVal = document.getElementById('spill-title').value;
    const contentVal = document.getElementById('spill-content').value;

    if (!titleVal || !contentVal) {
        alert('Please fill in all fields.');
        return;
    }

    const newItem = {
        id: 'user' + Date.now(),
        author: { name: 'You (Anon)', color: '#FFFFFF' },
        title: titleVal,
        content: contentVal,
        timestamp: 'Just now',
        likes: 0,
        views: 0
    };

    state.feed.unshift(newItem);
    feedContainer.prepend(createGossipCard(newItem));

    spillModal.classList.remove('open');
    document.getElementById('spill-title').value = '';
    document.getElementById('spill-content').value = '';

    // Reward for spilling tea?
    updateBalance(10);
    alert('Tea Spilled! +10 Reputation Points');
});


// --- Loop & Init ---

function startGossipLoop() {
    for (let i = 0; i < 3; i++) {
        addGossipToFeed();
    }
    function scheduleNext() {
        const delay = Math.floor(Math.random() * (7000 - 5000 + 1) + 5000);
        setTimeout(() => {
            addGossipToFeed();
            scheduleNext();
        }, delay);
    }
    scheduleNext();
}

// Ads Rotate
function rotateAds() {
    const adContent = [
        '<span style="font-size:0.7rem; color:#888; margin-right:10px">AD</span> <b>Campus Cafe</b>: Buy 1 Get 1 Free on Lattes!',
        '<span style="font-size:0.7rem; color:#888; margin-right:10px">AD</span> <b>Tech Club</b>: Hackathon registration open.',
        '<span style="font-size:0.7rem; color:#888; margin-right:10px">AD</span> <b>Study Abroad</b>: Applications due Friday.'
    ];
    let idx = 0;
    setInterval(() => {
        headerAd.innerHTML = adContent[idx];
        idx = (idx + 1) % adContent.length;
    }, 10000);
    headerAd.innerHTML = adContent[0];
}


function init() {
    renderTrending();
    renderMovies();
    renderFood();
    renderRewards();
    startGossipLoop();
    rotateAds();

    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Handle FAB specifically or prevent default link behavior
            if (btn.id === 'spill-btn') return;

            navItems.forEach(i => i.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.dataset.target;
            if (target === 'home' || target === 'services') {
                switchView(target);
            } else if (target) {
                alert(target.charAt(0).toUpperCase() + target.slice(1) + ' feature coming soon!');
            }
        });
    });

    // Sub-tabs logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });
}

init();
