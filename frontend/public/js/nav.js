// Role-based navigation configuration
const navConfig = {
    admin: [
        { name: 'Dashboard', url: 'admin-dashboard.html' }
    ],
    shop_owner: [
        { name: 'Dashboard', url: 'dashboard.html' },
        { name: 'Products', url: 'products.html' },
        { name: 'Orders', url: 'orders.html' }
    ],
    user: [
        { name: 'Marketplace', url: 'marketplace.html' },
        { name: 'My Orders', url: 'my-orders.html' }
    ]
};

function initNavigation() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return;

    const navElement = document.getElementById('navbar-links');
    if (!navElement) return;

    const links = navConfig[user.role] || [];
    
    navElement.innerHTML = links.map(link => `
        <li class="nav-item">
            <a class="nav-link ${window.location.pathname.includes(link.url) ? 'active' : ''}" href="${link.url}">
                ${link.name}
            </a>
        </li>
    `).join('');
}

// Call this on page load
document.addEventListener('DOMContentLoaded', initNavigation);
