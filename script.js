const contactForm = document.getElementById("contactForm");
const submitButton = document.getElementById("submitButton");
const message = document.getElementById("message");

// Adresse de ton Worker.
// On la remplacera par la vraie adresse après son déploiement.
const BACKEND_URL = "https://webfree-mail.smessagerie24.workers.dev";

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!email || !phone) {
        message.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    submitButton.disabled = true;
    message.textContent = "Envoi en cours...";

    try {
        const response = await fetch(BACKEND_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                phone: phone
            })
        });

        if (!response.ok) {
            throw new Error("Erreur du serveur");
        }

        const result = await response.json();

        console.log(result);

        message.textContent = "Votre demande a bien été envoyée.";

        contactForm.reset();

    } catch (error) {
        console.error(error);

        message.textContent =
            "Impossible d'envoyer le formulaire. Réessayez plus tard.";
    } finally {
        submitButton.disabled = false;
    }
});