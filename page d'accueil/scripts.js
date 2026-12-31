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

// On récupère la vidéo de fond dans la page
const video = document.querySelector('.bg-video');

// On vérifie que la vidéo existe bien avant de l'utiliser
if (video) {
    // On coupe le son : les navigateurs refusent la lecture automatique avec du son
    video.muted = true;

    // Si l'utilisateur a demandé moins d'animations, on laisse la vidéo en pause
    const moinsAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (moinsAnimations) {
        video.pause();
    } else {
        // On lance la lecture ; play() signale une erreur si le navigateur la bloque
        video.play().catch(() => {
            // Lecture automatique bloquée : on démarre au premier clic ou toucher
            const start = () => video.play().catch(() => {});

            // { once: true } : l'écouteur ne sert qu'une seule fois puis se retire
            document.addEventListener('click', start, { once: true });
            document.addEventListener('touchstart', start, { once: true });
        });
    }
}
