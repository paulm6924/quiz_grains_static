// Sons
const sonBon = new Audio("static/sons/Son_correct.mp3");
const sonMauvais = new Audio("static/sons/Son_faux.mp3");

// Tableau des paires
const paires = [
    { mechant: "static/image_nv_2/Image1.jpg", gentil: "static/image_nv_2/Image2.jpg" },
    { gentil: "static/image_nv_2/Image3.jpg", mechant: "static/image_nv_2/Image4.jpg" },
    { mechant: "static/image_nv_2/Image5.jpg", gentil: "static/image_nv_2/Image6.jpg" },
    { mechant: "static/image_nv_2/Image7.jpg", gentil: "static/image_nv_2/Image8.jpg" },
    { gentil: "static/image_nv_2/Image9.jpg", mechant: "static/image_nv_2/Image10.jpg" },
    { gentil: "static/image_nv_2/Image11.jpg", mechant: "static/image_nv_2/Image12.jpg" },
    { mechant: "static/image_nv_2/Image13.jpg", gentil: "static/image_nv_2/Image14.png" },
    { gentil: "static/image_nv_2/Image15.jpg", mechant: "static/image_nv_2/Image16.jpg" },
    { gentil: "static/image_nv_2/Image17.jpg", mechant: "static/image_nv_2/Image18.jpg" },
    { mechant: "static/image_nv_2/Image19.jpg", gentil: "static/image_nv_2/Image20.jpg" },
    { mechant: "static/image_nv_2/Image21.jpg", gentil: "static/image_nv_2/Image22.jpg" },
    { gentil: "static/image_nv_2/Image23.jpg", mechant: "static/image_nv_2/Image24.jpg" },
    { mechant: "static/image_nv_2/Image25.jpg", gentil: "static/image_nv_2/Image26.jpg" },
    { gentil: "static/image_nv_2/Image27.jpg", mechant: "static/image_nv_2/Image28.jpg" },
    { mechant: "static/image_nv_2/Image29.jpg", gentil: "static/image_nv_2/Image30.png" },
    { gentil: "static/image_nv_2/Image31.jpg", mechant: "static/image_nv_2/Image32.jpg" }
];

let index = 0;
let score = 0;
let canEarnPointForCurrentPair = true;

const zoneJeu = document.getElementById("jeu");

zoneJeu.innerHTML = `
    <h2>Niveau 2 : Clique sur l'image du grain de beauté MÉCHANT !</h2>

    <div id="progression">
        <div id="progression-barre">
            <div id="progression-remplie"></div>
        </div>
        <div id="progression-texte">Image 1 sur ${paires.length}</div>
    </div>

    <div id="zone-contenu"></div>
    <div id="message" style="margin-bottom: 10px; font-weight: bold; min-height: 1.5em;"></div>
    <div id="score">Score : 0</div>
`;

function chargerPaire() {
    canEarnPointForCurrentPair = true;
    if (index >= paires.length) {
        afficherFinDuJeu();
        return;
    }
    const paire = paires[index];
    const contenu = document.getElementById("zone-contenu");
    const ordre = Math.random() < 0.5 ? ['gentil', 'mechant'] : ['mechant', 'gentil'];
    
    contenu.innerHTML = `
        <div class="images clickable-images" style="display: flex; justify-content: center; gap: 20px; margin-bottom: 15px;">
            ${ordre.map(type => {
                const id = `img-${type}`;
                const classe = 'clickable-image';
                const data = `data-role="${type}"`;
                const src = paire[type];
                return `<img id="${id}" src="${src}" class="${classe}" ${data} style="width: 250px; height: 250px; object-fit: cover; border-radius: 10px; cursor: pointer;">`;
            }).join('')}
        </div>
    `;
    
    const progressionPourcentage = ((index + 1) / paires.length) * 100;
    document.getElementById("progression-remplie").style.width = `${progressionPourcentage}%`;
    document.getElementById("progression-texte").textContent = `Image ${index + 1} sur ${paires.length}`;
    initialiserClicImages();
}

function initialiserClicImages() {
    const images = document.querySelectorAll(".clickable-image");
    const message = document.getElementById("message");

    images.forEach(i => i.style.pointerEvents = 'auto');

    images.forEach(img => {
        img.addEventListener("click", function handleImageClick(e) {
            const clickedImage = e.target;
            const role = clickedImage.dataset.role;

            if (role === "mechant") {
                if (canEarnPointForCurrentPair) {
                    message.textContent = "Bonne réponse !";
                    message.style.color = "#28a745";
                    score++;
                    document.getElementById("score").textContent = `Score : ${score}`;
                } else {
                    message.textContent = "C'est la bonne réponse ! (Pas de point)";
                    message.style.color = "#28a745";
                }
                sonBon.pause();
                sonBon.currentTime = 0;
                sonBon.play();
                clickedImage.classList.add("bonne-reponse");

                images.forEach(i => i.style.pointerEvents = 'none');

                setTimeout(() => {
                    message.textContent = ""; 
                    clickedImage.classList.remove("bonne-reponse");
                    index++; 
                    chargerPaire(); 
                }, 1500);

            } else {
                message.textContent = "Mauvais choix. Ce grain est gentil. Essayez encore !";
                message.style.color = "#dc3545";
                sonMauvais.pause();
                sonMauvais.currentTime = 0;
                sonMauvais.play();
                clickedImage.classList.add("mauvaise-reponse");
                canEarnPointForCurrentPair = false;

                setTimeout(() => {
                    message.textContent = ""; 
                    clickedImage.classList.remove("mauvaise-reponse");
                }, 1000);
            }
        });
    });
}

function afficherFinDuJeu() {
    zoneJeu.innerHTML = `
        <h2>Bravo ! Score final : ${score}/${paires.length}</h2>
        <div style="display: flex; justify-content: center; gap: 20px; margin-top: 20px;">
            <button onclick="location.reload()">Rejouer</button>
            <button onclick="retourMenu()">Retour au menu</button>
        </div>
    `;
}

function retourMenu() {
    window.location.href = "index.html";
}

chargerPaire();
