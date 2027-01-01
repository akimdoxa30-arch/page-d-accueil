// ===== Menu sur téléphone : le bouton à trois traits ouvre et ferme la liste des liens =====
const nav = document.querySelector('.nav');
const menuBouton = document.querySelector('.menu-bouton');

if (nav && menuBouton) {
    // Ouvre ou ferme le menu, et l'annonce aux lecteurs d'écran
    const reglerMenu = (ouvert) => {
        nav.classList.toggle('nav--ouvert', ouvert);
        menuBouton.setAttribute('aria-expanded', ouvert);
        menuBouton.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    };

    menuBouton.addEventListener('click', () => {
        reglerMenu(!nav.classList.contains('nav--ouvert'));
    });

    // Un clic sur un lien du menu le referme
    nav.querySelectorAll('.nav-liens a').forEach((lien) => {
        lien.addEventListener('click', () => reglerMenu(false));
    });

    // La touche Échap le referme aussi
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') reglerMenu(false);
    });
}

// ===== Vidéo de fond : chargée seulement quand c'est raisonnable =====
const video = document.querySelector('.bg-video');

if (video && video.dataset.src) {
    // Grand écran uniquement : sur téléphone, 2,9 Mo de vidéo coûtent cher en forfait
    const grandEcran = window.matchMedia('(min-width: 961px)').matches;
    // L'utilisateur a demandé moins d'animations
    const moinsAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // L'utilisateur a activé l'économie de données
    const economie = navigator.connection && navigator.connection.saveData;

    if (grandEcran && !moinsAnimations && !economie) {
        // On coupe le son : les navigateurs refusent la lecture automatique avec du son
        video.muted = true;
        video.src = video.dataset.src;

        // play() signale une erreur si le navigateur bloque la lecture automatique
        video.play().catch(() => {
            // On démarre alors au premier clic ou toucher
            const start = () => video.play().catch(() => {});
            document.addEventListener('click', start, { once: true });
            document.addEventListener('touchstart', start, { once: true });
        });
    }
}

// ===== Adresse e-mail : assemblée ici pour que les robots de spam ne la trouvent pas dans la page =====
document.querySelectorAll('[data-courriel-nom]').forEach((lien) => {
    lien.href = 'mailto:' + lien.dataset.courrielNom + '@' + lien.dataset.courrielDomaine;
});

// ===== Mesure d'audience : uniquement avec l'accord du visiteur =====
const GA_ID = 'G-JEHT1DPC5H';               // identifiant public Google Analytics
const CLE_CHOIX = 'choix-mesure-audience';  // nom sous lequel le choix est mémorisé
const DUREE_CHOIX = 180 * 24 * 60 * 60 * 1000; // on redemande après 6 mois

// Lit le choix mémorisé : 'accepte', 'refuse' ou null (pas encore de choix)
function lireChoix() {
    try {
        const memo = JSON.parse(localStorage.getItem(CLE_CHOIX));
        if (memo && Date.now() - memo.date < DUREE_CHOIX) return memo.choix;
    } catch (e) {
        // Stockage indisponible ou valeur illisible : on considère qu'il n'y a pas de choix
    }
    return null;
}

function memoriserChoix(choix) {
    try {
        localStorage.setItem(CLE_CHOIX, JSON.stringify({ choix: choix, date: Date.now() }));
    } catch (e) {
        // Navigation privée stricte : le choix ne vaut que pour cette visite
    }
}

// Charge la balise Google (Google Analytics), une seule fois
let gtmCharge = false;
function chargerGTM() {
    if (gtmCharge) return;
    gtmCharge = true;
    window.dataLayer = window.dataLayer || [];
    // Fonction officielle de Google : elle doit transmettre "arguments" tel quel
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_ID);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
}

// Efface les cookies de mesure Google déjà posés (quand le visiteur retire son accord)
function effacerCookiesMesure() {
    document.cookie.split(';').forEach((cookie) => {
        const nom = cookie.split('=')[0].trim();
        if (nom.startsWith('_ga') || nom.startsWith('_gid') || nom.startsWith('_gcl')) {
            const fin = '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            document.cookie = nom + fin;
            document.cookie = nom + fin + '; domain=' + location.hostname;
            document.cookie = nom + fin + '; domain=.' + location.hostname;
        }
    });
}

// Construit et affiche le bandeau de choix
function afficherBandeau() {
    if (document.querySelector('.cookies')) return;

    const bandeau = document.createElement('section');
    bandeau.className = 'cookies';
    bandeau.setAttribute('aria-label', 'Choix sur la mesure d\'audience');

    const texte = document.createElement('p');
    texte.className = 'cookies-texte';
    texte.append('Acceptez-vous la mesure de fréquentation du site par Google ? ');
    const lien = document.createElement('a');
    lien.href = 'confidentialite.html';
    lien.textContent = 'En savoir plus';
    texte.append(lien);

    const boutons = document.createElement('div');
    boutons.className = 'cookies-boutons';

    const refuser = document.createElement('button');
    refuser.type = 'button';
    refuser.className = 'btn btn--contour';
    refuser.textContent = 'Refuser';

    const accepter = document.createElement('button');
    accepter.type = 'button';
    accepter.className = 'btn btn--plein';
    accepter.textContent = 'Accepter';

    boutons.append(refuser, accepter);
    bandeau.append(texte, boutons);
    document.body.append(bandeau);

    accepter.addEventListener('click', () => {
        memoriserChoix('accepte');
        bandeau.remove();
        chargerGTM();
    });

    refuser.addEventListener('click', () => {
        const dejaCharge = gtmCharge;
        memoriserChoix('refuse');
        effacerCookiesMesure();
        bandeau.remove();
        // Si la mesure tournait déjà, on recharge la page pour l'arrêter vraiment
        if (dejaCharge) location.reload();
    });
}

// Au chargement : on applique le choix mémorisé, sinon on pose la question
const choix = lireChoix();
if (choix === 'accepte') {
    chargerGTM();
} else if (choix === null) {
    afficherBandeau();
}

// Le bouton « Gérer les cookies » du pied de page permet de changer d'avis
document.querySelectorAll('[data-cookies]').forEach((bouton) => {
    bouton.addEventListener('click', afficherBandeau);
});
