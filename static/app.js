const form = document.getElementById("profileForm");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("profileCard");
const message = document.getElementById("message");
const bio = document.getElementById("bio");

bio.addEventListener("input", () => {
    message.textContent = "";
});

function buildCard(profile) {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.alt = profile.name;

    if (profile.image_url) {
    img.src = profile.image_url;
}

    img.addEventListener("error", () => {
        img.alt = "Profile image unavailable";
    });

    const heading = document.createElement("h2");
    heading.textContent = profile.name;

    const paragraph = document.createElement("p");
    paragraph.textContent = profile.bio;

    card.append(img, heading, paragraph);

    return card;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";
    cardArea.replaceChildren();

    const body = Object.fromEntries(
        fields.map((field) => [
            field,
            document.getElementById(field).value
        ])
    );

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            message.className = "error";
            message.textContent =
                data.errors
                    ? Object.values(data.errors).join(" ")
                    : "Something went wrong.";
            return;
        }

        cardArea.replaceChildren(buildCard(data));
        message.textContent = "Profile card generated successfully!";
        message.className = "muted";

    } catch (error) {
        message.className = "error";
        message.textContent =
            "Cannot reach the server. Is it running?";
    }
});