const fs = require('fs');
const path = require('path');

const indexContent = fs.readFileSync('index.html', 'utf8');

// Extract common header parts
const headMatch = indexContent.match(/([\s\S]*?)<!-- Hero Section -->/);
if (!headMatch) {
    console.error("Could not find start of Hero Section");
    process.exit(1);
}
let headerHtml = headMatch[1];

// Update nav links to point to HTML files instead of hashes
headerHtml = headerHtml.replace(/href="#hero"/g, 'href="index.html"');
headerHtml = headerHtml.replace(/href="#discover"/g, 'href="decouvrir.html"');
headerHtml = headerHtml.replace(/href="#circuits"/g, 'href="circuits.html"');
headerHtml = headerHtml.replace(/href="#festivals"/g, 'href="festivals.html"');
headerHtml = headerHtml.replace(/href="#stay"/g, 'href="sejourner.html"');
headerHtml = headerHtml.replace(/href="#boutique"/g, 'href="boutique.html"');
headerHtml = headerHtml.replace(/href="#contact"/g, 'href="contact.html"');

// Add theme switcher to the header
const navMenuEnd = headerHtml.indexOf('</ul>');
if (navMenuEnd !== -1) {
    const themeSwitcherHtml = `
                    <li class="theme-switcher">
                        <button id="themeToggle" aria-label="Changer le thème">
                            <i class="fa-solid fa-palette"></i>
                        </button>
                    </li>
`;
    headerHtml = headerHtml.substring(0, navMenuEnd) + themeSwitcherHtml + headerHtml.substring(navMenuEnd);
}

// Extract common footer parts
const footerMatch = indexContent.match(/<!-- Footer -->([\s\S]*)/);
if (!footerMatch) {
    console.error("Could not find Footer");
    process.exit(1);
}
let footerHtml = '    <!-- Footer -->\n' + footerMatch[1];
footerHtml = footerHtml.replace(/href="#discover"/g, 'href="decouvrir.html"');
footerHtml = footerHtml.replace(/href="#circuits"/g, 'href="circuits.html"');

// Extract sections
const extractSection = (idRegex, nextSectionRegex) => {
    const startMatch = indexContent.match(idRegex);
    if (!startMatch) return null;
    const startIndex = startMatch.index;
    
    let endMatch = null;
    if (nextSectionRegex) {
        endMatch = indexContent.match(nextSectionRegex);
    }
    
    const endIndex = endMatch ? endMatch.index : indexContent.indexOf('<!-- Footer -->');
    return indexContent.substring(startIndex, endIndex);
};

const heroSection = extractSection(/<!-- Hero Section -->/, /<!-- Discover Section -->/);
const discoverSection = extractSection(/<!-- Discover Section -->/, /<!-- Interactive Itineraries Section -->/);
const circuitsSection = extractSection(/<!-- Interactive Itineraries Section -->/, /<!-- Festivals Timeline Section -->/);
const festivalsSection = extractSection(/<!-- Festivals Timeline Section -->/, /<!-- Plan Your Stay Section \(Directory\) -->/);
const staySection = extractSection(/<!-- Plan Your Stay Section \(Directory\) -->/, /<!-- Boutique Section -->/);
// For boutique we grab both Boutique and Contact form (which is inside boutique section currently)
const boutiqueSectionMatch = indexContent.match(/<!-- Boutique Section -->[\s\S]*?(?=<!-- Footer -->)/);
const boutiqueSection = boutiqueSectionMatch ? boutiqueSectionMatch[0] : '';

// Insert images
let discoverUpdated = discoverSection.replace(
    /<div class="svg-placeholder-capitole">\s*<!-- Stylized SVG Representation of the 3 Temples of the Capitole -->[\s\S]*?<\/svg>\s*<\/div>/,
    `<div class="image-wrapper"><img src="C:/Users/jammo/.gemini/antigravity/brain/0d5d028b-8b84-458d-b03d-ac6def96f11b/illustrated_ancient_roman_ruins_1780849330000.png" alt="Ancient Roman Ruins" style="border-radius: 10px; width: 100%; height: auto;"></div>`
);

// Instead of absolute path which breaks when deployed, let's copy images to public/assets? 
// For now, I'll use the absolute path but it's better to tell the system to copy them later.
// Let's use relative paths and copy the files in the next step.
discoverUpdated = discoverUpdated.replace(
    /C:\/Users\/jammo\/\.gemini\/antigravity\/brain\/0d5d028b-8b84-458d-b03d-ac6def96f11b\/illustrated_ancient_roman_ruins_1780849330000\.png/,
    'assets/ruins.png'
);

let boutiqueUpdated = boutiqueSection.replace(
    /<div class="interactive-map-svg">[\s\S]*?<\/svg>\s*<\/div>/,
    `<div class="image-wrapper"><img src="assets/olive_oil.png" alt="Olive Oil" style="border-radius: 10px; width: 100%; height: auto;"></div>`
);

const setActiveLink = (html, linkName) => {
    return html.replace(/class="nav-link active"/g, 'class="nav-link"').replace(`href="${linkName}" class="nav-link"`, `href="${linkName}" class="nav-link active"`);
};

const createPage = (filename, content, activeLink) => {
    const pageHtml = setActiveLink(headerHtml, activeLink) + content + footerHtml;
    fs.writeFileSync(filename, pageHtml);
    console.log(`Created ${filename}`);
};

createPage('index.html', heroSection, 'index.html');
createPage('decouvrir.html', discoverUpdated, 'decouvrir.html');
createPage('circuits.html', circuitsSection, 'circuits.html');
createPage('festivals.html', festivalsSection, 'festivals.html');
createPage('sejourner.html', staySection, 'sejourner.html');
createPage('boutique.html', boutiqueUpdated, 'boutique.html');
createPage('contact.html', '<section class="section-padding"><div class="container"><h2 class="text-center">Contactez-nous</h2><p class="text-center">Le formulaire de contact se trouve sur la page Boutique.</p></div></section>', 'contact.html');

console.log("Pages split successfully.");
