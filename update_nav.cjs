const fs = require('fs');
const path = require('path');

const files = [
    'index.html',
    'decouvrir.html',
    'circuits.html',
    'festivals.html',
    'sejourner.html',
    'boutique.html',
    'contact.html'
];

const newNavbar = `
            <nav class="nav-menu" id="navMenu">
                <ul>
                    <li><a href="index.html" class="nav-link"><i class="fa-solid fa-monument"></i> Découvrir Sbeïtla</a></li>
                    <li><a href="cosmetique.html" class="nav-link"><i class="fa-solid fa-spa"></i> Tourisme Cosmétique</a></li>
                    <li><a href="circuits.html" class="nav-link"><i class="fa-solid fa-route"></i> Expériences Immersives</a></li>
                    <li><a href="festivals.html" class="nav-link"><i class="fa-solid fa-calendar-days"></i> Agenda Culturel</a></li>
                    <li><a href="sejourner.html" class="nav-link"><i class="fa-solid fa-bed"></i> Guide Pratique</a></li>
                    <li><a href="boutique.html" class="nav-link btn-contact-nav"><i class="fa-solid fa-shop"></i> Boutique DMO</a></li>
                    <li class="theme-switcher">
                        <button id="themeToggle" aria-label="Changer le thème" style="background: none; border: none; font-size: 1.2rem; cursor: pointer; color: var(--text-secondary);">
                            <i class="fa-solid fa-palette"></i>
                        </button>
                    </li>
                </ul>
            </nav>
`;

files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace the navbar
    const navStart = content.indexOf('<nav class="nav-menu" id="navMenu">');
    const navEnd = content.indexOf('</nav>') + 6;
    
    if (navStart !== -1 && navEnd !== -1) {
        content = content.substring(0, navStart) + newNavbar + content.substring(navEnd);
    }
    
    // Fix active classes depending on the file
    content = content.replace(/class="nav-link active"/g, 'class="nav-link"');
    
    let activeLink = file;
    if (file === 'decouvrir.html') {
        // We will rename decouvrir.html to cosmetique.html later, but for now we'll set active link
        activeLink = 'cosmetique.html';
    }
    
    content = content.replace(`href="${activeLink}" class="nav-link"`, `href="${activeLink}" class="nav-link active"`);
    
    fs.writeFileSync(file, content);
});

console.log("Navbar updated across all pages.");
