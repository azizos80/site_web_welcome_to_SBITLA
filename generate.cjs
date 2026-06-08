const fs = require('fs');

const createHeader = (activePage) => `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sbeïtla Tourisme</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="main-header">
        <div class="header-container">
            <a href="index.html" class="logo" id="main-logo">
                <span class="logo-icon"><i class="fa-solid fa-monument"></i></span>
                <div class="logo-text">
                    <span class="brand-name">SBEÏTLA</span>
                    <span class="brand-sub">DMO TOURISME</span>
                </div>
            </a>
            
            <button class="nav-toggle" aria-label="Toggle navigation" id="navToggle">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>
            
            <nav class="nav-menu" id="navMenu">
                <ul>
                    <li><a href="index.html" class="nav-link ${activePage === 'index.html' ? 'active' : ''}"><i class="fa-solid fa-compass"></i> Découvrir Sbeïtla</a></li>
                    <li><a href="festivals.html" class="nav-link ${activePage === 'festivals.html' ? 'active' : ''}"><i class="fa-solid fa-calendar-days"></i> Que faire ?</a></li>
                    <li><a href="sejourner.html" class="nav-link ${activePage === 'sejourner.html' ? 'active' : ''}"><i class="fa-solid fa-bed"></i> Planifier votre séjour</a></li>
                    <li><a href="circuits.html" class="nav-link ${activePage === 'circuits.html' ? 'active' : ''}"><i class="fa-solid fa-route"></i> Les circuits</a></li>
                    <li><a href="boutique.html" class="nav-link ${activePage === 'boutique.html' ? 'active' : ''}"><i class="fa-solid fa-shop"></i> Boutique</a></li>
                    <li><a href="contact.html" class="nav-link ${activePage === 'contact.html' ? 'active' : ''}"><i class="fa-solid fa-envelope"></i> Contact</a></li>
                    <li class="theme-switcher">
                        <button id="themeToggle" aria-label="Changer le thème" style="background: none; border: none; font-size: 1.2rem; cursor: pointer; color: var(--text-secondary);">
                            <i class="fa-solid fa-palette"></i>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
    <main style="padding-top: 80px;">
`;

const createFooter = () => `
    </main>
    <footer class="main-footer">
        <div class="container text-center">
            <p>&copy; 2026 DMO Sbeïtla. Tous droits réservés.</p>
        </div>
    </footer>
    <script src="app.js"></script>
</body>
</html>`;

const pages = {
    'index.html': `
        <section class="hero-section">
            <div class="hero-bg"></div>
            <div class="hero-overlay" style="background: rgba(0,0,0,0.5);"></div>
            <div class="hero-content" style="position: relative; z-index: 10;">
                <h1 class="hero-title" style="color: #fff; text-shadow: 0 4px 15px rgba(0,0,0,0.9); font-weight: 700;">Découvrir Sbeïtla</h1>
                <p class="hero-description" style="color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,0.9); font-weight: 400; font-size: 1.5rem;">L'éclat de l'Antique, le souffle de la Montagne</p>
            </div>
        </section>
        
        <section class="section-padding">
            <div class="container">
                <h2 class="section-title text-center" style="margin-bottom: 2rem;">1. Tourisme Culturel et Historique</h2>
                <div class="grid grid-2-equal">
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-landmark" style="color: var(--gold);"></i> Le Site Archéologique de Sbeïtla</h4>
                        <p>S'étendant sur 50 hectares, c'est l'un des sites les plus importants de Tunisie. Sa pièce maîtresse est le Capitole, unique dans le monde romain car il est composé de trois temples distincts juxtaposés dédiés à la triade divine païenne. Le site abrite également le Forum, l'Arc d'Antonin, des arcs de triomphe, le théâtre romain, des thermes publics et privés, un réseau d'égouts et des canaux d'eau en poterie, des pressoirs à huile d'olive, le pont romain, ainsi que plusieurs églises byzantines (du IVe au VIIe siècle) avec leurs bassins de baptême dans le complexe chrétien et des maisons fortifiées.</p>
                        <div class="image-wrapper" style="margin-top: 1rem;"><img src="assets/ruins.png" alt="Ancient Roman Ruins" style="border-radius: 10px; width: 100%; height: auto; box-shadow: var(--shadow-md);"></div>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-building-columns" style="color: var(--gold);"></i> Le Musée Archéologique de Sbeïtla</h4>
                        <p>C'est le seul musée de la région du Centre-Ouest. Il a été réhabilité le 18 avril 2023 à l'occasion du Mois du Patrimoine. Il dispose de 4 salles exposant des pièces rares (cendriers, stèles funéraires, mosaïques, statues de marbre, inscriptions latines) ainsi qu'une monnaie d'argent islamique carrée très rare datant de l'époque hafside. Les pièces y sont présentées à l'aide de tablettes numériques.</p>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-tree-city" style="color: var(--gold);"></i> Le Centre Culturel et de Loisirs du Parc Sfeitla</h4>
                        <p>Un espace de détente familial comprenant un théâtre pour les manifestations culturelles, une salle d'exposition pour les produits artisanaux et des salles pour diverses activités.</p>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-mountain-sun" style="color: var(--gold);"></i> Le Centre Culturel de Montagne des Arts et Métiers de Semama</h4>
                        <p>Un phare culturel situé au pied du Djebel Semama, dont l'architecture mêle modernité et tradition, abritant des ateliers et un espace dédié à la valorisation de l'artisanat local.</p>
                    </div>
                </div>

                <h2 class="section-title text-center" style="margin-top: 4rem; margin-bottom: 2rem;">2. Tourisme Écologique, Montagnard et d'Aventure</h2>
                <div class="grid grid-2-equal">
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-mountain" style="color: var(--pine);"></i> Djebel Semama</h4>
                        <p>Il s'agit du 7ème plus haut sommet de la République Tunisienne avec une altitude de 1314 mètres, caractérisé par une importante richesse forestière (pins de montagne).</p>
                        <div class="image-wrapper" style="margin-top: 1rem;"><img src="assets/mountain.png" alt="Djebel Semama" style="border-radius: 10px; width: 100%; height: auto; box-shadow: var(--shadow-md);"></div>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-water" style="color: var(--pine);"></i> Le Village Montagnard d'Aïn Selsela</h4>
                        <p>Réputé pour ses paysages magnifiques et l'abondance de ses sources d'eau, c'est un pôle par excellence pour le tourisme de randonnée, le camping et l'écotourisme.</p>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-campground" style="color: var(--pine);"></i> Camping, Cyclotourisme et Aventure</h4>
                        <p>Sbeïtla et ses environs sont parfaits pour les circuits de VTT sur pistes naturelles, la marche en montagne et le camping en milieu naturel.</p>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-binoculars" style="color: var(--pine);"></i> Tourisme de Chasse</h4>
                        <p>La région est particulièrement connue pour l'organisation de sessions de chasse, notamment la chasse au sanglier.</p>
                    </div>
                </div>

                <h2 class="section-title text-center" style="margin-top: 4rem; margin-bottom: 2rem;">3. Tourisme Agricole Biologique</h2>
                <div class="grid grid-2-equal">
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <img src="https://images.unsplash.com/photo-1590004953392-5aba2e72269a?w=800&q=80" alt="Verger de pommes" style="border-radius: 8px; margin-bottom: 1rem; height: 200px; width: 100%; object-fit: cover;">
                        <h4><i class="fa-solid fa-apple-whole" style="color: var(--clay);"></i> Le Festival de la Pomme à Sbeïba</h4>
                        <p>Il promeut la production locale de haute qualité, qui est exportée à l'étranger, contribuant ainsi au rayonnement international de la région.</p>
                    </div>
                    <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                        <h4><i class="fa-solid fa-seedling" style="color: var(--clay);"></i> Les Produits Biologiques de la zone de Chrayaâ (Machrek Chams)</h4>
                        <p>Ils constituent une base solide pour le développement d'un tourisme agricole biologique et durable.</p>
                    </div>
                </div>

                <h2 class="section-title text-center" style="margin-top: 4rem; margin-bottom: 2rem;">4. Patrimoine Immatériel et Artisanat</h2>
                <div class="card" style="padding: 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); text-align: center;">
                    <img src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80" alt="Artisanat traditionnel" style="border-radius: 8px; margin-bottom: 1.5rem; height: 300px; width: 100%; object-fit: cover;">
                    <i class="fa-solid fa-hands-holding-circle" style="font-size: 3rem; color: var(--gold); margin-bottom: 1rem;"></i>
                    <p style="font-size: 1.1rem; max-width: 800px; margin: 0 auto;">L'artisanat local est fortement ancré dans l'utilisation de l'alfa (matière première majeure). On y produit également des tissages traditionnels (Margoum, Klim, Flij), des vêtements traditionnels, de la sculpture sur pierre et sur bois, ainsi qu'un riche patrimoine culinaire.</p>
                </div>
            </div>
        </section>
    `,
    'festivals.html': `
        <section class="section-padding">
            <div class="container">
                <div class="text-center" style="margin-bottom: 3rem;">
                    <span class="subtitle">Que faire ?</span>
                    <h2 class="section-title">Agenda des Festivals et Manifestations Culturelles</h2>
                    <p class="section-intro">Sbeïtla est devenue un carrefour événementiel majeur dynamisant le secteur touristique :</p>
                    <div class="image-wrapper" style="margin-top: 2rem; max-width: 800px; margin-left: auto; margin-right: auto;"><img src="assets/festival.png" alt="Festival de Sbeitla" style="border-radius: 10px; width: 100%; height: auto; box-shadow: var(--shadow-md);"></div>
                </div>
                
                <div class="grid grid-2-equal">
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--tunis-blue);">
                        <h4><i class="fa-solid fa-film"></i> Les Journées Cinématographiques de Carthage (JCC) à Sbeïtla</h4>
                        <p>Inaugurées dans la région le 17 décembre 2024, elles intègrent le cinéma et les séminaires scientifiques comme outils de promotion touristique.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--gold);">
                        <h4><i class="fa-solid fa-shield-halved"></i> L'Événement "Les Journées Romaines"</h4>
                        <p>Organisé par l'association Sana Sfeitla, il reconstitue la vie romaine antique au cœur du site archéologique, notamment la célèbre bataille du roi Grégoire (Gregorius) contre les sept Abbadilah.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--gold);">
                        <h4><i class="fa-solid fa-globe"></i> Le Festival International des Abbadilah</h4>
                        <p>L'un des festivals les plus importants de la région, jouant un rôle clé dans l'animation culturelle et économique à l'échelle nationale et internationale.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--pine);">
                        <h4><i class="fa-solid fa-music"></i> Le Festival de la Fête des Bergers à Semama</h4>
                        <p>Organisé au Centre Culturel de Sbeïtla, il valorise la culture pastorale montagnarde à travers des spectacles artistiques, des plats traditionnels et des séminaires scientifiques.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--clay);">
                        <h4><i class="fa-solid fa-star"></i> La Journée du Tourisme Arabe</h4>
                        <p>Célébrée au complexe touristique sous le slogan "Tourisme et Investissement", elle met en valeur le patrimoine en vue de son inscription à l'UNESCO.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--tunis-blue);">
                        <h4><i class="fa-solid fa-moon"></i> Le Festival des Nuits de la Médina & "Angham Al Rouh"</h4>
                        <p>Événements ramadanesques (chants soufis et animations urbaines) qui stimulent la dynamique économique nocturne.</p>
                    </div>
                    <div class="card" style="padding: 1.5rem; background: var(--bg-card); border-left: 4px solid var(--text-muted); grid-column: 1 / -1;">
                        <h4><i class="fa-solid fa-book-open"></i> Les Séminaires de "La Médina" et "L'Andalousie"</h4>
                        <p>Deux colloques scientifiques internationaux organisés chaque année sur le site archéologique par l'Institut Supérieur des Études Appliquées en Humanités.</p>
                    </div>
                </div>
            </div>
        </section>
    `,
    'sejourner.html': `
        <section class="stay-section section-padding">
            <div class="container">
                <div class="section-header text-center">
                    <span class="subtitle">Guide Pratique</span>
                    <h2 class="section-title">Planifier Votre Séjour</h2>
                    <div class="underline"></div>
                </div>
                
                <!-- Directory Filter Bar -->
                <div class="directory-filter-bar" id="directoryTabs">
                    <button class="dir-filter-btn active" data-filter="all">Tous</button>
                    <button class="dir-filter-btn" data-filter="hotel"><i class="fa-solid fa-hotel"></i> Hôtels</button>
                    <button class="dir-filter-btn" data-filter="restaurant"><i class="fa-solid fa-utensils"></i> Restaurants</button>
                    <button class="dir-filter-btn" data-filter="agency"><i class="fa-solid fa-map"></i> Agences</button>
                </div>
                
                <!-- Directory Grid -->
                <div class="directory-grid" id="directoryGrid">
                    
                    <!-- Hôtels -->
                    <div class="dir-card hotel" data-type="hotel">
                        <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80" alt="Hôtel Sufetula" style="width: 100%; height: 200px; object-fit: cover;">
                        <div class="dir-card-badge"><i class="fa-solid fa-hotel"></i> Hôtel</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <span class="class-text">3 Étoiles</span>
                            </div>
                            <h4 class="dir-name">Hôtel Sufetula</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Route de Kasserine</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-bed"></i> <strong>118 lits</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:77465911" class="tel-link"><i class="fa-solid fa-phone"></i> 77 465 911</a>
                                <a href="tel:98610151" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 98 610 151</a>
                            </div>
                        </div>
                    </div>

                    <div class="dir-card hotel" data-type="hotel">
                        <div class="dir-card-badge"><i class="fa-solid fa-hotel"></i> Hôtel</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <span class="class-text">4 Étoiles</span>
                            </div>
                            <h4 class="dir-name">Hôtel Byzacène</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Zone Touristique, Route Nationale n°13</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-bed"></i> <strong>212 lits</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:77465236" class="tel-link"><i class="fa-solid fa-phone"></i> 77 465 236</a>
                            </div>
                        </div>
                    </div>

                    <div class="dir-card hotel" data-type="hotel">
                        <div class="dir-card-badge"><i class="fa-solid fa-hotel"></i> Hôtel</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <span class="class-text">2 Étoiles</span>
                            </div>
                            <h4 class="dir-name">Hôtel El Mehdi</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Avenue du 14 Janvier</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-bed"></i> <strong>46 lits</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:9246845" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 92 468 45</a>
                                <a href="tel:77468452" class="tel-link"><i class="fa-solid fa-phone"></i> 77 468 452</a>
                            </div>
                        </div>
                    </div>

                    <!-- Restaurants -->
                    <div class="dir-card restaurant" data-type="restaurant">
                        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" alt="Restaurant" style="width: 100%; height: 200px; object-fit: cover;">
                        <div class="dir-card-badge restaurant-badge"><i class="fa-solid fa-utensils"></i> Restaurant</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-utensils gold-text"></i><i class="fa-solid fa-utensils gold-text"></i>
                                <span class="class-text">2 Fourchettes</span>
                            </div>
                            <h4 class="dir-name">Restaurant Flavius</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Avenue du 14 Janvier</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-users"></i> <strong>120 couverts</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:98357767" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 98 357 767</a>
                            </div>
                        </div>
                    </div>

                    <div class="dir-card restaurant" data-type="restaurant">
                        <div class="dir-card-badge restaurant-badge"><i class="fa-solid fa-utensils"></i> Restaurant</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-utensils gold-text"></i><i class="fa-solid fa-utensils gold-text"></i>
                                <span class="class-text">2 Fourchettes</span>
                            </div>
                            <h4 class="dir-name">Restaurant Le Capitole</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Avenue du 14 Janvier</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-users"></i> <strong>120 couverts</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:24141368" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 24 141 368</a>
                            </div>
                        </div>
                    </div>

                    <div class="dir-card restaurant" data-type="restaurant">
                        <div class="dir-card-badge restaurant-badge"><i class="fa-solid fa-utensils"></i> Restaurant</div>
                        <div class="dir-card-body">
                            <div class="dir-rating">
                                <i class="fa-solid fa-utensils gold-text"></i><i class="fa-solid fa-utensils gold-text"></i>
                                <span class="class-text">2 Fourchettes</span>
                            </div>
                            <h4 class="dir-name">Restaurant Parc Sfeitla</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Avenue du 14 Janvier</p>
                            <div class="dir-metrics">
                                <span class="metric-item"><i class="fa-solid fa-users"></i> <strong>100 couverts</strong></span>
                            </div>
                            <div class="dir-contact">
                                <a href="tel:77467711" class="tel-link"><i class="fa-solid fa-phone"></i> 77 467 711</a>
                            </div>
                        </div>
                    </div>

                    <!-- Agences -->
                    <div class="dir-card agency" data-type="agency">
                        <div class="dir-card-badge agency-badge"><i class="fa-solid fa-map"></i> Agence de Voyages</div>
                        <div class="dir-card-body">
                            <h4 class="dir-name">Royaume des Voyages</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Rue d'Algérie</p>
                            <div class="dir-contact">
                                <a href="tel:94787105" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 94 787 105</a>
                            </div>
                        </div>
                    </div>

                    <div class="dir-card agency" data-type="agency">
                        <div class="dir-card-badge agency-badge"><i class="fa-solid fa-map"></i> Agence de Voyages</div>
                        <div class="dir-card-body">
                            <h4 class="dir-name">Voyages du Royaume</h4>
                            <p class="dir-info-text"><i class="fa-solid fa-location-dot"></i> Parc de Sbeïtla</p>
                            <div class="dir-contact">
                                <a href="tel:98110703" class="tel-link"><i class="fa-solid fa-mobile-screen"></i> 98 110 703</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,
    'circuits.html': `
        <section class="section-padding background-dark-alt">
            <div class="container">
                <div class="section-header text-center" style="margin-bottom: 4rem;">
                    <span class="subtitle" style="color: var(--gold); letter-spacing: 2px; text-transform: uppercase;">Expériences Immersives</span>
                    <h2 class="section-title" style="font-size: 3rem;">Les Circuits de Sbeïtla</h2>
                    <p style="max-width: 700px; margin: 1rem auto; font-size: 1.2rem;">Découvrez notre sélection de circuits immersifs et premium pour explorer la région sous un nouveau jour.</p>
                </div>
                
                <!-- Circuit 1 -->
                <div class="card circuit-premium-card" style="display: flex; flex-wrap: wrap; background: var(--bg-card); border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 4rem; box-shadow: var(--shadow-md);">
                    <div style="flex: 1; min-width: 300px; padding: 3rem;">
                        <span class="badge" style="background: rgba(197, 146, 35, 0.1); color: var(--gold); padding: 0.5rem 1rem; border-radius: 20px; font-weight: 600; margin-bottom: 1rem; display: inline-block;"><i class="fa-solid fa-monument"></i> Tourisme Culturel & Gastronomie</span>
                        <h3 style="font-size: 2rem; margin-bottom: 1rem;">1. La Table des Rois Romains</h3>
                        <p style="font-style: italic; margin-bottom: 2rem; color: var(--text-muted);">Ce circuit casse les codes de la visite passive en transformant le touriste en archéologue d'un jour, en cuisinier traditionnel et en spectateur culturel sous les étoiles.</p>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--gold);">
                            <h4 style="color: var(--gold); margin-bottom: 0.5rem;">Jour 1 : L'Immersion Antique et le Repas Sacré</h4>
                            <p><strong>Matin :</strong> Chasse aux trésors romains théâtralisée dans le Site Archéologique.</p>
                            <p><strong>Midi :</strong> Atelier "Chez l'habitant" pour préparer la Barkoukech locale et le pain Tabouna.</p>
                            <p><strong>Soir :</strong> Visite guidée des mosaïques du musée, suivie d'un dîner de terroir et nuit à l'Hôtel Sufetula avec vue sur les ruines éclairées.</p>
                        </div>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--gold);">
                            <h4 style="color: var(--gold); margin-bottom: 0.5rem;">Jour 2 : L'Art du Brin d'Alfa et la Magie du Cinéma</h4>
                            <p><strong>Matin :</strong> Masterclass DIY en Alfa au Parc Sbeïtla avec des artisanes locales.</p>
                            <p><strong>Après-midi :</strong> Déjeuner éco-responsable puis balade contée en calèche vers les arches romaines.</p>
                            <p><strong>Soir :</strong> Immersion aux Journées du Cinéma de Carthage (JCC) avec projection en plein air au milieu des ruines.</p>
                        </div>

                        <div class="circuit-day" style="padding-left: 1rem; border-left: 3px solid var(--gold);">
                            <h4 style="color: var(--gold); margin-bottom: 0.5rem;">Jour 3 : Le Rituel du Café des Ruines et Clôture</h4>
                            <p><strong>Matin :</strong> Initiation à la distillation de l'armoise et du romarin chez l'habitant.</p>
                            <p><strong>Midi :</strong> Déjeuner d'adieu autour d'un grand couscous au bélier parfumé au romarin, puis départ.</p>
                        </div>
                    </div>
                    <div style="flex: 1; min-width: 300px;">
                        <img src="assets/ruins.png" alt="Ruines Romaines" style="width: 100%; height: 100%; object-fit: cover; min-height: 400px;">
                    </div>
                </div>

                <!-- Circuit 2 -->
                <div class="card circuit-premium-card" style="display: flex; flex-wrap: wrap; flex-direction: row-reverse; background: var(--bg-card); border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 4rem; box-shadow: var(--shadow-md);">
                    <div style="flex: 1; min-width: 300px; padding: 3rem;">
                        <span class="badge" style="background: rgba(46, 90, 68, 0.1); color: var(--pine); padding: 0.5rem 1rem; border-radius: 20px; font-weight: 600; margin-bottom: 1rem; display: inline-block;"><i class="fa-solid fa-mountain"></i> Écotourisme & Rando-Camping</span>
                        <h3 style="font-size: 2rem; margin-bottom: 1rem;">2. Les Sentiers de l'Alfa et des Étoiles</h3>
                        <p style="font-style: italic; margin-bottom: 2rem; color: var(--text-muted);">Un circuit dynamique, conçu pour les esprits aventuriers combinant effort physique à vélo, bivouac montagnard et reconnexion spirituelle à Samama.</p>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--pine);">
                            <h4 style="color: var(--pine); margin-bottom: 0.5rem;">Jour 1 : La Conquête de la Source Sacrée en VTT</h4>
                            <p><strong>Matin :</strong> Parcours VTT (18 km) à travers les oliveraies jusqu'à la source Ain al-Silsilah.</p>
                            <p><strong>Après-midi :</strong> Pique-nique zéro déchet, puis rando à vélo vers la base de la montagne.</p>
                            <p><strong>Soir :</strong> Installation du camp de base et dîner traditionnel autour du feu de camp au pied du Mont Samama.</p>
                        </div>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--pine);">
                            <h4 style="color: var(--pine); margin-bottom: 0.5rem;">Jour 2 : L'Ascension des Crêtes et la Nuit Mystique</h4>
                            <p><strong>Matin :</strong> Trekking sur les crêtes de Samama, observation de la faune et cueillette médicinale.</p>
                            <p><strong>Après-midi :</strong> Déjeuner des bergers rustique, puis atelier de chant et fabrication de flûtes avec les artistes locaux.</p>
                            <p><strong>Soir :</strong> Veillée musicale mystique (chant soufi) en plein air, nuit en bivouac sécurisé.</p>
                        </div>

                        <div class="circuit-day" style="padding-left: 1rem; border-left: 3px solid var(--pine);">
                            <h4 style="color: var(--pine); margin-bottom: 0.5rem;">Jour 3 : Le Grand Plongeon de Retour</h4>
                            <p><strong>Matin :</strong> Descente panoramique en VTT à travers les forêts de pins d'Alep vers Sbeïtla.</p>
                            <p><strong>Midi :</strong> Déjeuner "Energy-Boost" et remise des équipements.</p>
                        </div>
                    </div>
                    <div style="flex: 1; min-width: 300px;">
                        <img src="assets/mountain.png" alt="Montagne et Randonnée" style="width: 100%; height: 100%; object-fit: cover; min-height: 400px;">
                    </div>
                </div>

                <!-- Circuit 3 -->
                <div class="card circuit-premium-card" style="display: flex; flex-wrap: wrap; background: var(--bg-card); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-md);">
                    <div style="flex: 1; min-width: 300px; padding: 3rem;">
                        <span class="badge" style="background: rgba(200, 100, 70, 0.1); color: var(--clay); padding: 0.5rem 1rem; border-radius: 20px; font-weight: 600; margin-bottom: 1rem; display: inline-block;"><i class="fa-solid fa-apple-whole"></i> Agrotourisme Éco-Citoyen</span>
                        <h3 style="font-size: 2rem; margin-bottom: 1rem;">3. La Route de l'Or Rouge et des Vergers Bios</h3>
                        <p style="font-style: italic; margin-bottom: 2rem; color: var(--text-muted);">Une immersion exclusive au cœur de l'agriculture biologique et des fêtes saisonnières, idéale pour les adeptes du Slow Food.</p>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--clay);">
                            <h4 style="color: var(--clay); margin-bottom: 0.5rem;">Jour 1 : La Magie des Vergers de Sbiba</h4>
                            <p><strong>Matin :</strong> Accueil dans la plaine des pommiers, participation à la cueillette et découverte de l'irrigation locale.</p>
                            <p><strong>Après-midi :</strong> Déjeuner champêtre aux pommes locales, puis atelier coopératif de fabrication de jus et vinaigre bio.</p>
                            <p><strong>Soir :</strong> Dîner et nuitée à la Maison d'hôtes Ettaoufik.</p>
                        </div>
                        
                        <div class="circuit-day" style="margin-bottom: 1.5rem; padding-left: 1rem; border-left: 3px solid var(--clay);">
                            <h4 style="color: var(--clay); margin-bottom: 0.5rem;">Jour 2 : L'Échappée Solaire d'Al-Sharayya</h4>
                            <p><strong>Matin :</strong> Visite d'exploitations bios, extraction d'huile d'olive à froid et collecte de légumes.</p>
                            <p><strong>Après-midi :</strong> Grand pique-nique "de la ferme à la table", puis labo de cosmétiques pour créer huiles et savons.</p>
                            <p><strong>Soir :</strong> Célébration de la Journée du Tourisme Arabe avec dégustations et spectacles.</p>
                        </div>

                        <div class="circuit-day" style="padding-left: 1rem; border-left: 3px solid var(--clay);">
                            <h4 style="color: var(--clay); margin-bottom: 0.5rem;">Jour 3 : Le Savoir-Faire Ancestral et Éco-Achat</h4>
                            <p><strong>Matin :</strong> Rencontre avec des artisanes et initiation au métier à tisser vertical (Sadaya).</p>
                            <p><strong>Midi :</strong> Déjeuner patrimoine immatériel (Chorba Frik), puis passage par la Boutique DMO pour achats directs. Fin du circuit.</p>
                        </div>
                    </div>
                    <div style="flex: 1; min-width: 300px;">
                        <img src="https://images.unsplash.com/photo-1590004953392-5aba2e72269a?w=800&q=80" alt="Agriculture Biologique" style="width: 100%; height: 100%; object-fit: cover; min-height: 400px;">
                    </div>
                </div>

            </div>
        </section>
    `,
    'boutique.html': `
        <section class="section-padding">
            <div class="container">
                <div class="section-header text-center" style="margin-bottom: 4rem;">
                    <span class="subtitle">Artisanat & Terroir</span>
                    <h2 class="section-title">La Boutique DMO</h2>
                    <div class="underline"></div>
                </div>
                
                <div class="grid grid-2-equal" style="gap: 3rem; align-items: stretch;">
                    <div class="card" style="padding: 2.5rem; background: var(--bg-card); display: flex; flex-direction: column; box-shadow: var(--shadow-md);">
                        <h3 style="color: var(--gold); margin-bottom: 1.5rem; font-size: 1.8rem;"><i class="fa-solid fa-store"></i> Nos Produits Exclusifs</h3>
                        <p style="font-size: 1.1rem; margin-bottom: 2rem; color: var(--text-secondary);">Découvrez l'authenticité de Sbeïtla : huiles d'olive extra vierges issues de nos vergers biologiques, vinaigres de pomme artisanaux, et créations uniques en alfa tressées à la main par nos artisanes locales.</p>
                        <div style="flex-grow: 1; display: flex; align-items: center; justify-content: center;">
                            <img src="https://images.unsplash.com/photo-1555529733-0e67056058c3?w=800&q=80" alt="Boutique d'Artisanat" style="border-radius: 12px; width: 100%; height: 100%; min-height: 250px; object-fit: cover; box-shadow: var(--shadow-sm);">
                        </div>
                    </div>
                    
                    <div class="card" style="padding: 2.5rem; background: var(--bg-card); box-shadow: var(--shadow-md);">
                        <h3 style="color: var(--tunis-blue); margin-bottom: 1.5rem; font-size: 1.8rem;"><i class="fa-solid fa-location-crosshairs"></i> Notre Localisation Exacte</h3>
                        <p style="margin-bottom: 1.5rem; font-size: 1.1rem;"><strong>Adresse :</strong> Face au Site Archéologique, à côté du Musée Archéologique de Sbeïtla.</p>
                        <div style="position: relative; overflow: hidden; border-radius: 12px; box-shadow: var(--shadow-sm);">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1618.977322013169!2d9.112104!3d35.239634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fceb7cd36274e7%3A0x6b77af53f7c5e2d6!2sSbeitla%20Archaeological%20Site!5e0!3m2!1sen!2stn!4v1700000000000!5m2!1sen!2stn" width="100%" height="350" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,
    'contact.html': `
        <section class="section-padding">
            <div class="container">
                <div class="section-header text-center" style="margin-bottom: 4rem;">
                    <span class="subtitle">Nous Joindre</span>
                    <h2 class="section-title">Contactez DMO Sbeïtla</h2>
                    <div class="underline"></div>
                </div>

                <div class="grid grid-2-equal" style="gap: 3rem;">
                    <!-- Informations de Contact -->
                    <div class="card" style="padding: 3rem; background: var(--bg-card); box-shadow: var(--shadow-md);">
                        <h3 style="margin-bottom: 2rem; color: var(--gold);">Nos Coordonnées</h3>
                        
                        <div style="margin-bottom: 2rem; display: flex; align-items: flex-start; gap: 1.5rem;">
                            <div style="background: rgba(197, 146, 35, 0.1); padding: 1rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; width: 60px; height: 60px;">
                                <i class="fa-solid fa-envelope" style="color: var(--gold); font-size: 1.5rem;"></i>
                            </div>
                            <div>
                                <h4 style="margin-bottom: 0.2rem;">E-mail</h4>
                                <a href="mailto:dmosbeitla@gmail.com" style="color: var(--text-secondary); font-size: 1.1rem; text-decoration: underline;">dmosbeitla@gmail.com</a>
                            </div>
                        </div>

                        <div style="margin-bottom: 2rem; display: flex; align-items: flex-start; gap: 1.5rem;">
                            <div style="background: rgba(24, 119, 242, 0.1); padding: 1rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; width: 60px; height: 60px;">
                                <i class="fa-brands fa-facebook" style="color: #1877F2; font-size: 1.5rem;"></i>
                            </div>
                            <div>
                                <h4 style="margin-bottom: 0.2rem;">Facebook</h4>
                                <span style="color: var(--text-secondary); font-size: 1.1rem;">Dmo Sbeitla</span>
                            </div>
                        </div>

                        <div style="display: flex; align-items: flex-start; gap: 1.5rem;">
                            <div style="background: rgba(228, 64, 95, 0.1); padding: 1rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; width: 60px; height: 60px;">
                                <i class="fa-brands fa-instagram" style="color: #E4405F; font-size: 1.5rem;"></i>
                            </div>
                            <div>
                                <h4 style="margin-bottom: 0.2rem;">Instagram</h4>
                                <span style="color: var(--text-secondary); font-size: 1.1rem;">dmosbeitla</span>
                            </div>
                        </div>
                    </div>

                    <!-- Formulaire de Contact Professionnel -->
                    <div class="card" style="padding: 3rem; background: var(--bg-card); box-shadow: var(--shadow-md);">
                        <h3 style="margin-bottom: 2rem;">Envoyez-nous un message</h3>
                        <form style="display: flex; flex-direction: column; gap: 1.5rem;">
                            <div style="display: flex; gap: 1rem;">
                                <input type="text" placeholder="Nom complet" style="flex: 1; padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-dark); color: var(--text-primary); font-family: inherit;">
                                <input type="email" placeholder="Adresse E-mail" style="flex: 1; padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-dark); color: var(--text-primary); font-family: inherit;">
                            </div>
                            <input type="text" placeholder="Sujet de votre message" style="padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-dark); color: var(--text-primary); font-family: inherit;">
                            <textarea placeholder="Votre message..." rows="5" style="padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-dark); color: var(--text-primary); font-family: inherit; resize: vertical;"></textarea>
                            <button type="button" class="btn btn-primary" style="align-self: flex-start; padding: 1rem 2rem; border-radius: 8px; font-weight: 600;">Envoyer le message <i class="fa-solid fa-paper-plane" style="margin-left: 0.5rem;"></i></button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `
};

for (const [filename, content] of Object.entries(pages)) {
    const fullHtml = createHeader(filename) + content + createFooter();
    fs.writeFileSync(filename, fullHtml);
    console.log("Generated: " + filename);
}
