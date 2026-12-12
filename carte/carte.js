// Oooh : la carte web de mes captures.
// Leaflet affiche les tuiles d'OpenStreetMap, puis un repère par capture de mon backend.

// 1. L'adresse de la liste de mes captures : mon api.php en ligne
const API = 'https://ryan.techniques-graphiques.be/urban-eye-serveur/api/api.php';

// Le nom affiché de chaque catégorie, comme dans src/theme.js
const libelles = {
    stickers: 'Stickers',
    enseignes: 'Enseignes',
    graff: 'Graff',
    wtf: 'WTF',
    ecritures: 'Écritures',
};

// 2. La carte, dans <div id="carte">, centrée sur Bruxelles : [latitude, longitude], zoom 13
const carte = L.map('carte').setView([50.8467, 4.3525], 13);

// 3. Le fond : les tuiles d'OpenStreetMap. L'attribution est obligatoire (licence ODbL)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">les contributeurs d\'OpenStreetMap</a>',
}).addTo(carte);

const message = document.getElementById('message');

// Un texte reçu ne va jamais tel quel dans du HTML : < > & " ' deviennent du texte, jamais du code
const echapper = (texte) => String(texte).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

// 4. Le contenu de la bulle : la vignette, le titre, la catégorie, le lieu et la date.
// L'image a alt="" : le titre, juste en dessous, dit déjà ce qu'elle montre.
// width et height réservent sa place : la bulle s'ouvre à la bonne taille, avant que l'image arrive.
const bulle = (capture) => `
    <figure class="bulle">
        <img class="bulle__image" src="${echapper(capture.image)}" alt="" width="160" height="200">
        <figcaption class="bulle__legende">
            <strong class="bulle__titre">${echapper(capture.titre)}</strong>
            <span class="pastille pastille--${echapper(capture.categorie)}">${echapper(libelles[capture.categorie] ?? capture.categorie)}</span>
            <span class="bulle__lieu">${echapper(capture.lieu)}, ${echapper(capture.date)}</span>
        </figcaption>
    </figure>`;

// Le repère d'une catégorie : un div que carte.css dessine (couleur, forme)
const icone = (categorie) => L.divIcon({
    className: `repere repere--${categorie}`,
    iconSize: [24, 24],
});

// 5. Lire les captures, puis placer un repère pour chacune
const afficher = async () => {
    message.textContent = 'Chargement des captures...';
    try {
        const reponse = await fetch(API);
        if (!reponse.ok) {
            throw new Error(`le serveur a répondu ${reponse.status}`);
        }
        const { data } = await reponse.json();
        // Sans position (refus sur le téléphone), lat vaut null : pas de place sur la carte.
        // Leaflet lirait null comme 0 : le repère tomberait dans l'océan, au large de l'Afrique.
        const placees = data.filter((capture) => capture.lat !== null && capture.lng !== null);
        if (placees.length === 0) {
            message.textContent = 'Aucune capture n\'a de position.';
            return;
        }
        // title : le nom du repère, lu au survol et par un lecteur d'écran
        const reperes = placees.map((capture) =>
            L.marker([capture.lat, capture.lng], { icon: icone(capture.categorie), title: capture.titre })
                .bindPopup(bulle(capture)));
        // Un groupe : on l'ajoute à la carte, puis la carte se cadre pour les montrer tous
        const groupe = L.featureGroup(reperes).addTo(carte);
        carte.fitBounds(groupe.getBounds(), { padding: [40, 40] });
        const sans = data.length - placees.length;
        message.textContent = sans === 0 ? '' : `${sans} capture(s) sans position, absente(s) de la carte.`;
    } catch (erreur) {
        message.textContent = `Les captures n'ont pas pu être chargées : ${erreur.message}.`;
    }
};

afficher();
