
// Récupération des éléments HTML
const formulaire = document.getElementById("formulaire");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const commentaire = document.getElementById("commentaire");
const listeCommentaires = document.getElementById("liste-commentaires");

// Écoute de l'événement d'envoi du formulaire
formulaire.addEventListener("submit", function (evenement) {

    // Empêcher le rechargement de la page
    evenement.preventDefault();

    // Vérifier que les champs sont remplis
    if (
        nom.value.trim() === "" ||
        email.value.trim() === "" ||
        commentaire.value.trim() === ""
    ) {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    // Création d'un nouvel élément de liste
    const nouvelElement = document.createElement("li");

    // Récupération et affichage des informations
    nouvelElement.textContent =
        nom.value.trim() + " | " +
        email.value.trim() + " | " +
        commentaire.value.trim();

    // Ajouter le commentaire en bas de la liste
    listeCommentaires.appendChild(nouvelElement);

    // Vider les champs après l'envoi
    formulaire.reset();

});
 