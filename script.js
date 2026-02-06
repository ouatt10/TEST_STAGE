// ========================================
// CRÉATION DE COMPTE
// ========================================
function register(event) {
    event.preventDefault();
    
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value;

    if (!name || !email || !password) {
        showNotification("Veuillez remplir tous les champs", "error");
        return;
    }

    if (!validateEmail(email)) {
        showNotification("Veuillez entrer une adresse email valide", "error");
        return;
    }

    if (password.length < 6) {
        showNotification("Le mot de passe doit contenir au moins 6 caractères", "error");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("memberSince", new Date().toLocaleDateString('fr-FR'));

    showNotification("✅ Compte créé avec succès !", "success");
    
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}

// ========================================
// CONNEXION
// ========================================
function login(event) {
    event.preventDefault();
    
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if (email === storedEmail && password === storedPassword) {
        localStorage.setItem("connected", "true");
        localStorage.setItem("lastLogin", new Date().toLocaleString('fr-FR'));
        
        showNotification("✅ Connexion réussie !", "success");
        
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    } else {
        showNotification("❌ Email ou mot de passe incorrect", "error");
    }
}

// ========================================
// RÉINITIALISATION DU MOT DE PASSE
// ========================================
function resetPassword(event) {
    event.preventDefault();
    
    let email = document.getElementById("resetEmail").value.trim();
    let newPassword = document.getElementById("newPassword").value;
    
    let storedEmail = localStorage.getItem("email");

    if (!validateEmail(email)) {
        showNotification("Veuillez entrer une adresse email valide", "error");
        return;
    }

    if (email === storedEmail && newPassword !== "") {
        if (newPassword.length < 6) {
            showNotification("Le mot de passe doit contenir au moins 6 caractères", "error");
            return;
        }
        
        localStorage.setItem("password", newPassword);
        showNotification("✅ Mot de passe modifié avec succès !", "success");
        
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    } else {
        showNotification("❌ Email incorrect ou mot de passe vide", "error");
    }
}

// ========================================
// CHARGEMENT DE L'UTILISATEUR (DASHBOARD)
// ========================================
function loadUser() {
    let connected = localStorage.getItem("connected");
    
    if (connected !== "true") {
        window.location.href = "login.html";
        return;
    }

    let name = localStorage.getItem("name");
    let email = localStorage.getItem("email");
    let memberSince = localStorage.getItem("memberSince") || "Aujourd'hui";

    const displayName = name || email.split('@')[0];
    const initial = displayName.charAt(0).toUpperCase();

    // Header
    updateElement("headerName", displayName);
    updateElement("headerAvatar", initial);

    // Welcome
    updateElement("welcomeName", displayName);

    // Profile Section
    updateElement("profileDisplayName", displayName);
    updateElement("profileName", name || "Non renseigné");
    updateElement("profileEmail", email);
    updateElement("profileAvatar", initial);
    updateElement("memberSince", memberSince);
}

function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.innerText = value;
    }
}

// ========================================
// NAVIGATION DASHBOARD
// ========================================
function showSection(sectionId) {
    // Désactiver toutes les sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Activer la section demandée
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Mettre à jour les boutons de navigation
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
    });

    // Activer le bouton correspondant
    event.target.closest('.nav-item')?.classList.add('active');
}

// ========================================
// DÉCONNEXION
// ========================================
function logout() {
    if (confirm("Voulez-vous vraiment vous déconnecter ?")) {
        localStorage.removeItem("connected");
        showNotification("👋 Déconnexion réussie", "info");
        
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    }
}

// ========================================
// VALIDATION EMAIL
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// SYSTÈME DE NOTIFICATIONS
// ========================================
function showNotification(message, type = "info") {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styles inline pour la notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        color: '#fff',
        fontWeight: '500',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease-out',
        minWidth: '300px',
        textAlign: 'center'
    });
    
    // Couleurs selon le type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    // Ajouter au body
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// ANIMATIONS DES STATISTIQUES
// ========================================
function animateStats() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// ========================================
// MENU HAMBURGER (MOBILE)
// ========================================
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Fermer le menu quand on clique sur un lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// INTERSECTION OBSERVER (ANIMATIONS ON SCROLL)
// ========================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observer les éléments avec animation
    document.querySelectorAll('.feature-card, .value-card, .team-member, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// ========================================
// GESTION DES BOUTONS D'ACTION
// ========================================
function initActionButtons() {
    // Boutons d'action rapide
    document.querySelectorAll('.action-card').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification("Cette fonctionnalité sera bientôt disponible !", "info");
        });
    });
    
    // Boutons de paramètres
    document.querySelectorAll('.settings-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification("Cette fonctionnalité sera bientôt disponible !", "info");
        });
    });
}

// ========================================
// GESTION DE LA SIDEBAR (MOBILE)
// ========================================
function initSidebar() {
    // Toggle sidebar sur mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
}

// ========================================
// INITIALISATION AU CHARGEMENT
// ========================================
document.addEventListener("DOMContentLoaded", function() {
    // Si on est sur la page dashboard
    if (window.location.pathname.includes("dashboard.html")) {
        loadUser();
        initActionButtons();
        initSidebar();
    }
    
    // Si on est sur la page d'accueil
    if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
        animateStats();
        initScrollAnimations();
    }
    
    // Initialisation globale
    initHamburgerMenu();
    initSmoothScroll();
    
    // Animation des cartes au survol (dashboard)
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ========================================
// GESTION DU SCROLL (NAVBAR)
// ========================================
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    }
});

// ========================================
// ANIMATIONS CSS (KEYFRAMES)
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        padding: 1rem;
        border-radius: 12px;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
    }
`;
document.head.appendChild(style);