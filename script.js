function calculerPrix() {

    var voiture = document.getElementById("voiture").value;
    var dateDebut = document.getElementById("dateDebut").value;
    var dateFin = document.getElementById("dateFin").value;
    var prixTotal = document.getElementById("prixTotal");
    var message = document.getElementById("message");

    message.textContent = "";

    // Vérifier les dates et le véhicule
    if (voiture === "" || dateDebut === "" || dateFin === "") {
        message.textContent = "Veuillez remplir les informations de réservation.";
        return;
    }

    var debut = new Date(dateDebut);
    var fin = new Date(dateFin);
    // Vérifier si la date est passée
    const maintenant = new Date();

    const aujourdhui = new Date(
        maintenant.getFullYear(),
        maintenant.getMonth(),
        maintenant.getDate()
    );

    const dateChoisie = new Date(dateDebut + "T00:00:00");

    if (dateChoisie < aujourdhui) {

        message.className = "text-danger text-center fw-bold";

        message.textContent =
            "La date de début ne peut pas être passée.";

        prixTotal.value = "";

        return;
    }
    // Vérifier les dates
    if (fin < debut) {
        message.textContent =
            "La date de fin doit être supérieure ou égale à la date de début.";
        return;
    }

    // Calcul du nombre de jours
    var difference = fin - debut;

    var nombreJours =
        difference / (1000 * 60 * 60 * 24);

    // Une location d'une seule journée
    if (nombreJours === 0) {
        nombreJours = 1;
    }

    // Le value du select contient directement le prix
    var option = document.getElementById("voiture").selectedOptions[0];

    var prixJournalier = Number(option.dataset.prix || voiture);

    var total = nombreJours * prixJournalier;

    prixTotal.value = total + " DT";
    return {
        nombreJours: nombreJours,
        prixJournalier: prixJournalier,
        total: total
    };
}


document.getElementById("reservationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var telephone = document.getElementById("telephone").value;
    var categorie = document.getElementById("categorie").value;
    var voiture = document.getElementById("voiture").value;
    var dateDebut = document.getElementById("dateDebut").value;
    var dateFin = document.getElementById("dateFin").value;

    var message = document.getElementById("message");

    message.textContent = "";

    // Validation
    // Vérifier le nom du client
    if (nom.trim().length < 3) {

        message.className = "text-danger text-center fw-bold";

        message.textContent =
            "Le nom doit contenir au moins 3 caractères.";

        return;
    }

    // Vérifier le téléphone tunisien
    const telephoneRegex = /^[0-9]{8}$/;

    if (!telephoneRegex.test(telephone.trim())) {

        message.className = "text-danger text-center fw-bold";

        message.textContent =
            "Le numéro de téléphone doit contenir 8 chiffres.";

        return;
    }
    if (nom === "") {
        message.textContent = "Veuillez saisir votre nom et prénom.";
        return;
    }

    if (email === "") {
        message.textContent = "Veuillez saisir votre email.";
        return;
    }

    if (telephone === "") {
        message.textContent = "Veuillez saisir votre téléphone.";
        return;
    }

    if (categorie === "") {
        message.textContent = "Veuillez sélectionner une catégorie.";
        return;
    }

    if (voiture === "") {
        message.textContent = "Veuillez sélectionner une voiture.";
        return;
    }

    if (dateDebut === "" || dateFin === "") {
        message.textContent = "Veuillez sélectionner les dates.";
        return;
    }

    var debut = new Date(dateDebut);
    var fin = new Date(dateFin);
    
    if (fin < debut) {
        message.textContent =
            "La date de fin doit être supérieure ou égale à la date de début.";
        return;
    }

    // Calculer le prix
    const calcul = calculerPrix();

    if (!calcul) {
        return;
    }

    // Conserver le fonctionnement de la première version
    if (!document.getElementById("prixJournalier")) {
        message.textContent = "Réservation validée avec succès.";
        return;
    }

    // Récupérer le nom du véhicule
    const nomVoiture =
        document.getElementById("voiture").selectedOptions[0].text;

    // Récupérer le nom de la catégorie
    const nomCategorie =
        document.getElementById("categorie").selectedOptions[0].text;

    // Créer un objet contenant les informations du devis
    const devis = {

        nom: nom,
        email: email,
        telephone: telephone,
        categorie: nomCategorie,
        voiture: nomVoiture,
        dateDebut: dateDebut,
        dateFin: dateFin,
        nombreJours: calcul.nombreJours,
        prixJournalier: calcul.prixJournalier,
        total: calcul.total

    };

    // Enregistrer les informations
    sessionStorage.setItem("devis", JSON.stringify(devis));

    // Rediriger vers la page du devis
    window.location.href = "devis.html";
});   
