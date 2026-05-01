// ============================================================
// QU'EST-CE QU'UN TABLEAU (ARRAY) ?
// Un tableau est une liste qui peut contenir plusieurs éléments.
// Exemple : let fruits = ["pomme", "banane", "orange"];
// Ici on crée un tableau VIDE qui va contenir nos vêtements.
// Le mot "let" sert à créer une variable.
// ============================================================
let clothes = [];

// ============================================================
// QU'EST-CE QU'UNE FONCTION ?
// Une fonction est un bloc de code qu'on peut appeler quand on veut.
// On la crée avec le mot "function" suivi d'un nom.
// Cette fonction s'appelle quand on clique sur le bouton "Add".
// ============================================================
function addClothes() {
  // ----------------------------------------------------------
  // QU'EST-CE QUE document.getElementById ?
  // C'est une commande qui cherche un élément dans la page HTML
  // grâce à son "id". Ensuite .value récupère ce que l'utilisateur
  // a écrit ou sélectionné dans ce champ.
  // Exemple : si l'utilisateur a écrit "Blue shirt" dans le champ
  // description, alors la variable description = "Blue shirt"
  // ----------------------------------------------------------
  let type = document.getElementById("type").value;
  let description = document.getElementById("description").value;
  let colors = document.getElementById("colors").value;
  let price = document.getElementById("price").value;
  let discount = document.getElementById("discount").value;
  let poster = document.getElementById("poster").value;

  // ----------------------------------------------------------
  // QU'EST-CE QU'UNE VALIDATION ?
  // Avant d'ajouter un vêtement, on vérifie que l'utilisateur
  // a bien rempli tous les champs correctement.
  // On utilise "if" pour vérifier une condition.
  // Si la condition est vraie, on affiche un message d'erreur
  // et "return" arrête la fonction immédiatement.
  // ----------------------------------------------------------

  // Si type est vide ("") cela veut dire que rien n'est sélectionné
  if (type == "") {
    alert("Please select a type !");
    return;
  }

  // Si description est vide ("") l'utilisateur n'a rien écrit
  if (description == "") {
    alert("Please fill in the description !");
    return;
  }

  // Le prix doit être supérieur à 0 ET inférieur ou égal à 1000
  // On utilise || qui veut dire "OU" : si l'une OU l'autre condition est vraie
  if (price <= 0 || price > 1000) {
    alert("Price must be between 1 and 1000 !");
    return;
  }

  // La remise doit être entre 0 et 100 (c'est un pourcentage)
  if (discount < 0 || discount > 100) {
    alert("Discount must be between 0 and 100 !");
    return;
  }

  // L'URL doit commencer par http:// ou https://
  // .startsWith("texte") vérifie si une chaîne commence par ce texte
  // Le ! devant veut dire "NON" : si elle ne commence PAS par...
  // && veut dire "ET" : les deux conditions doivent être vraies en même temps
  // if (
  //   poster == "" ||
  //   (!poster.startsWith("http://") && !poster.startsWith("https://"))
  // ) {
  //   alert("Please enter a valid URL !");
  //   return;
  // }

  // Mais il y a plus simple comme code :

  if (poster == "") {
    alert("Please fill in the image URL !");
    return;
  }
  //Et dans le home.html, le type="url" sur le champ fait déjà la validation automatiquement :<input type="url" id="poster" name="poster" placeholder="https://..." />

  // ----------------------------------------------------------
  // QU'EST-CE QU'UN OBJET ?
  // Un objet regroupe plusieurs informations sous un même nom.
  // On le crée avec des accolades { }.
  // Chaque information s'appelle une "propriété" : nom: valeur
  // Exemple : let personne = { nom: "Sabrina", age: 25 };
  // Ici on crée un objet avec toutes les infos du vêtement.
  // Number() convertit le texte en nombre pour faire des calculs.
  //Cet objet sert à regrouper toutes les informations d'UN vêtement en un seul paquet avant de l'ajouter au tableau.
  //Sans objet, il y aurait 6 tableaux séparés :
  // ----------------------------------------------------------
  let newClothes = {
    type: type,
    description: description,
    colors: colors,
    price: Number(price),
    discount: Number(discount),
    poster: poster,
  };

  // ----------------------------------------------------------
  // Le bouton Add appelle la fonction addClothes()
  //La fonction addClothes() lit le formulaire, crée l'objet,
  // puis .push() l'ajoute au tableau.push() ajoute un élément à la fin d'un tableau.
  // Clic sur le bouton
  //         ↓
  // addClothes() s'exécute
  //         ↓
  // lit les champs du formulaire
  //         ↓
  // crée l'objet newClothes { }
  //         ↓
  // .push() ajoute l'objet dans le tableau clothes
  //         ↓
  // renderClothes() affiche le tableau à l'écran
  // Avant : clothes = []
  // Après  : clothes = [ {type:"Shirt", description:"Blue"...} ]
  // ----------------------------------------------------------
  clothes.push(newClothes);

  // On appelle les fonctions pour mettre à jour la page
  //Imaginez que le tableau HTML et le tableau JavaScript sont deux choses séparées :
  // tableau JavaScript (la mémoire)     tableau HTML (ce qu'on voit)
  // clothes = [                         ┌─────────────────────────┐
  //   {type:"Shirt", price:100},        │  vide au début...       │
  // ]                                   └─────────────────────────┘
  // Quand vous faites .push(), l'objet est ajouté en mémoire mais le tableau HTML ne se met pas à jour tout seul !
  // C'est là que renderClothes() intervient — elle lit le tableau JavaScript et redessine le tableau HTML à partir de zéro :
  // clothes = [                         ┌──────────────────────────┐
  //   {type:"Shirt", price:100},   →→→  │ Shirt  | 100$ | ...     │
  //   {type:"Hat",   price:50 },   →→→  │ Hat    | 50$  | ...     │
  // ]                                   └──────────────────────────┘
  // En résumé :

  // .push() → sauvegarde en mémoire
  // renderClothes() → affiche à l'écran

  // Les deux sont nécessaires ! 😊
  renderClothes(); // re-affiche le tableau HTML
  updateStats(); // met à jour le compteur et la moyenne
  saveToLocalStorage(); // sauvegarde les données

  // ----------------------------------------------------------
  // .reset() vide tous les champs du formulaire d'un coup
  // .focus() remet le curseur sur un champ du formulaire pour un nouveau add clothes (prêt à retaper)
  // ----------------------------------------------------------
  document.getElementById("myForm").reset();
  document.getElementById("type").focus();
}

// ============================================================
// CETTE FONCTION AFFICHE TOUS LES VETEMENTS DANS LE TABLEAU HTML
// Elle vide d'abord le tableau, puis le reconstruit entièrement.
//renderClothes() reconstruit tout le tableau depuis le début à chaque fois qu'elle est appelée.
// Si on n'efface pas, imaginons qu'on ajoute 3 vêtements :
// Sans innerHTML = "" ❌
// 1er ajout → affiche Shirt
// 2ème ajout → affiche Shirt + Shirt + Pants   ← Shirt en double !
// 3ème ajout → affiche Shirt + Shirt + Pants + Shirt + Pants + Hat  ← tout en triple !
// Avec innerHTML = "" ✅
// 1er ajout → efface tout → affiche Shirt
// 2ème ajout → efface tout → affiche Shirt + Pants
// 3ème ajout → efface tout → affiche Shirt + Pants + Hat
// Donc on efface d'abord pour repartir de zéro, puis on relit le tableau clothes et on reaffiche tout proprement. 😊
// ============================================================
function renderClothes() {
  // On récupère la partie <tbody> du tableau HTML (le corps du tableau)
  // querySelector cherche un élément avec un sélecteur CSS
  let tbody = document.querySelector("table tbody");

  // On vide le tableau (innerHTML = le contenu HTML à l'intérieur)
  // En mettant "" on efface tout ce qu'il y avait dedans
  tbody.innerHTML = "";

  // ----------------------------------------------------------
  // QU'EST-CE QU'UNE BOUCLE FOR ?
  // Une boucle répète un bloc de code plusieurs fois.
  // let i = 0       → on commence à l'index 0 (le premier élément)
  // i < clothes.length → on continue tant que i est plus petit que la taille du tableau
  // i++             → à chaque tour, on ajoute 1 à i
  // Exemple : si clothes a 3 éléments, la boucle tourne 3 fois (i=0, i=1, i=2)
  // ----------------------------------------------------------
  for (let i = 0; i < clothes.length; i++) {
    // On récupère le vêtement numéro i dans le tableau
    // clothes[0] = premier vêtement, clothes[1] = deuxième, etc.
    let item = clothes[i];

    // Calcul du prix final après remise
    // Exemple : prix=100, remise=20% → finalPrice = 100 - (100*20/100) = 80
    let finalPrice = item.price - (item.price * item.discount) / 100;

    // ----------------------------------------------------------
    // On choisit la couleur du texte selon le prix final
    // On utilise if / else if / else (si / sinon si / sinon)
    // ----------------------------------------------------------
    let priceColor = "";

    if (finalPrice <= 200) {
      priceColor = "green";
    } else if (finalPrice <= 700) {
      priceColor = "blue";
    } else {
      priceColor = "red";
    }

    // ----------------------------------------------------------
    // On crée une nouvelle ligne <tr> dans le tableau HTML
    // document.createElement("tr") crée un élément HTML <tr>
    // ----------------------------------------------------------
    let row = document.createElement("tr");

    // ----------------------------------------------------------
    // On remplit la ligne avec les données du vêtement
    // On utilise la concaténation avec + pour assembler le texte HTML
    // style='color:...' change la couleur du texte directement
    // row.innerHTML contient :
    // html<td>Shirt</td>
    // <td>Blue shirt</td>
    // <td style='color:#FF0000'>#FF0000</td>
    // <td style='color:green'>100$</td>
    // <td>10%</td>
    // <td><img src='https://...' width='100' height='100'></td>
    // <td><button onclick='deleteClothes(0)'>Delete</button></td>
    // Et c'est exactement une ligne du tableau que vous voyez à l'écran ! 😊
    //     // ----------------------------------------------------------
    row.innerHTML =
      "<td>" +
      item.type +
      "</td>" +
      "<td>" +
      item.description +
      "</td>" +
      "<td style='color:" +
      item.colors +
      "'>" +
      item.colors +
      "</td>" +
      "<td style='color:" +
      priceColor +
      "'>" +
      item.price +
      " $</td>" +
      "<td>" +
      item.discount +
      " %</td>" +
      "<td><img src='" +
      item.poster +
      "' width='100' height='100'></td>" +
      "<td><button onclick='deleteClothes(" +
      i +
      ")'>Delete</button></td>";

    // On ajoute la ligne dans le tableau HTML
    // appendChild ajoute un élément enfant à l'intérieur d'un autre élément
    // renderClothes() fait TOUT ça, appendChild est juste un outil à l'intérieur de renderClothes().
    // Voyez renderClothes() comme une recette :
    // renderClothes() fait :
    // │
    // ├── 1. vide le tableau        → tbody.innerHTML = ""
    // │
    // ├── 2. pour chaque vêtement :
    // │       ├── crée une ligne    → createElement("tr")
    // │       ├── remplit la ligne  → row.innerHTML = "..."
    // │       └── ajoute la ligne   → appendChild(row)   ← outil
    // │
    // └── résultat : tableau affiché à l'écran ✅
    // appendChild est juste l'étape qui ajoute chaque ligne une par une. Sans lui, renderClothes() créerait les lignes mais ne les mettrait jamais dans le tableau ! 😊
    tbody.appendChild(row);
  }
}

// ============================================================
// CETTE FONCTION SUPPRIME UN VETEMENT DU TABLEAU
// Elle reçoit l'"index" (la position) du vêtement à supprimer
// ============================================================
function deleteClothes(index) {
  // ----------------------------------------------------------
  // .splice(index, 1) supprime 1 élément à la position "index"
  // Exemple : clothes = ["chemise", "pantalon", "robe"]
  // clothes.splice(1, 1) → supprime "pantalon" (position 1)
  // Résultat : clothes = ["chemise", "robe"]
  // ----------------------------------------------------------
  clothes.splice(index, 1);

  // On met à jour l'affichage après la suppression
  renderClothes();
  updateStats();
  saveToLocalStorage();
}

// ============================================================
// CETTE FONCTION AFFICHE LE NOMBRE DE VETEMENTS ET LA MOYENNE
// ============================================================
function updateStats() {
  // On calcule la somme de tous les prix
  // On commence à 0 et on ajoute chaque prix un par un
  //clothes[i] sert à accéder à un vêtement précis dans le tableau selon sa position.
  // Exemple concret :
  // javascriptclothes = [
  //     { type: "Shirt", price: 100 },   // position 0
  //     { type: "Pants", price: 50  },   // position 1
  //     { type: "Hat",   price: 30  },   // position 2
  // ]
  // La boucle tourne 3 fois :
  // javascript// Tour 1 : i = 0
  // clothes[0].price  →  100
  // total = 0 + 100   →  100

  // // Tour 2 : i = 1
  // clothes[1].price  →  50
  // total = 100 + 50  →  150

  // // Tour 3 : i = 2
  // clothes[2].price  →  30
  // total = 150 + 30  →  180
  // Donc i change à chaque tour et pointe sur un vêtement différent à chaque fois. C'est pour ça qu'on met i entre les crochets et pas un chiffre fixe ! 😊
  // Si on mettait clothes[0] à la place, on additionnerait toujours le prix du premier vêtement.
  let total = 0;
  for (let i = 0; i < clothes.length; i++) {
    total = total + clothes[i].price;
  }

  // On calcule la moyenne : total divisé par le nombre de vêtements
  // On vérifie d'abord que le tableau n'est pas vide (évite la division par 0)
  let average = 0;
  if (clothes.length > 0) {
    average = total / clothes.length;
  }

  // ----------------------------------------------------------
  // .textContent change le texte affiché dans un élément HTML
  // .toFixed(2) arrondit un nombre à 2 décimales
  // Exemple : 33.3333 devient "33.33"
  // ----------------------------------------------------------
  document.getElementById("count").textContent = clothes.length;
  document.getElementById("average").textContent = average.toFixed(2);
}

// ============================================================
// CETTE FONCTION SAUVEGARDE LE TABLEAU DANS LE NAVIGATEUR
// localStorage permet de garder des données même après fermeture
// JSON.stringify convertit un tableau/objet en texte (string)
// car localStorage ne peut stocker que du texte
// ============================================================
function saveToLocalStorage() {
  localStorage.setItem("clothes", JSON.stringify(clothes));
}

// ============================================================
// CETTE FONCTION CHARGE LES DONNEES SAUVEGARDEES AU DEMARRAGE
// Elle est appelée une seule fois quand la page s'ouvre
// ============================================================
function loadFromLocalStorage() {
  // localStorage.getItem récupère les données sauvegardées
  // Si rien n'est sauvegardé, savedClothes sera "null" (vide/rien)
  let savedClothes = localStorage.getItem("clothes");

  // On vérifie que des données existent avant de les utiliser
  if (savedClothes != null) {
    // JSON.parse fait l'inverse de JSON.stringify :
    // il reconvertit le texte en tableau/objet JavaScript
    clothes = JSON.parse(savedClothes);

    renderClothes();
    updateStats();
  }
}

// ----------------------------------------------------------
// Cette ligne appelle loadFromLocalStorage dès que la page s'ouvre
// Elle est en dehors de toute fonction, donc elle s'exécute
// automatiquement au chargement de la page.
//Cette ligne s'exécute automatiquement quand la page s'ouvre !
// Imaginez ce scénario :
// 1. Vous ajoutez 5 vêtements        → sauvegardés dans localStorage
// 2. Vous fermez le navigateur
// 3. Vous rouvrez la page            → loadFromLocalStorage() s'exécute
// 4. Vos 5 vêtements réapparaissent  ✅
// Sans cette ligne :
// 1. Vous ajoutez 5 vêtements        → sauvegardés dans localStorage
// 2. Vous fermez le navigateur
// 3. Vous rouvrez la page            → tableau VIDE ❌
// Les données sont bien sauvegardées mais personne ne va les chercher !
// C'est comme avoir ses affaires dans un coffre-fort — saveToLocalStorage() met les affaires dedans, et loadFromLocalStorage() les ressort quand vous revenez. 😊
// ----------------------------------------------------------
loadFromLocalStorage();
