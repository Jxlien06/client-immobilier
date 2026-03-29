<?php
// On vérifie si le formulaire a été soumis
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Récupération et nettoyage des données pour éviter les failles XSS
    $nom = htmlspecialchars(trim($_POST['nom']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    $sujet = htmlspecialchars(trim($_POST['sujet']));
    $message = htmlspecialchars(trim($_POST['message']));

    // Vérification que les champs requis ne sont pas vides
    if (empty($nom) || empty($email) || empty($message)) {
        // Redirection avec un message d'erreur
        header("Location: contact.html?status=error");
        exit;
    }

    // Vérification de la validité de l'email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header("Location: contact.html?status=invalid_email");
        exit;
    }

    // Paramètres de l'email
    $destinataire = "contact@tondomaine.com"; // REMPLACE PAR TON ADRESSE EMAIL
    $sujet_email = "Nouvelle demande de contact : " . $sujet;
    
    // Corps de l'email
    $contenu = "Vous avez reçu un nouveau message depuis le site web.\n\n";
    $contenu .= "Nom : " . $nom . "\n";
    $contenu .= "Email : " . $email . "\n";
    $contenu .= "Sujet : " . $sujet . "\n\n";
    $contenu .= "Message :\n" . $message . "\n";

    // En-têtes de l'email
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // Envoi de l'email
    if (mail($destinataire, $sujet_email, $contenu, $headers)) {
        // Succès : redirection avec un paramètre de succès
        header("Location: contact.html?status=success");
    } else {
        // Échec
        header("Location: contact.html?status=server_error");
    }
} else {
    // Si on accède au fichier directement sans poster le formulaire
    header("Location: contact.html");
    exit;
}
?>