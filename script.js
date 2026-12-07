
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("bookingForm");

    if (!form) {
        alert("Booking form not found!");
        return;
    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const vehicle = document.getElementById("vehicle").value;
        const date = document.getElementById("date").value;
        const pickup = document.getElementById("pickup").value;
        const destination = document.getElementById("destination").value;
        const passengers = document.getElementById("passengers").value;

        const message =
            "Booking Enquiry\n\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Vehicle: " + vehicle + "\n" +
            "Date: " + date + "\n" +
            "Pickup: " + pickup + "\n" +
            "Destination: " + destination + "\n" +
            "Passengers: " + passengers;

        const whatsappNumber = "919985925839";

        const url = "https://wa.me/" +
            whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.location.href = url;

    });

});

// Gallery Image Preview
document.addEventListener("DOMContentLoaded", function () {

    const galleryImages = document.querySelectorAll(".gallery-item img");

    galleryImages.forEach(function (img) {

        img.style.cursor = "pointer";

        img.addEventListener("click", function () {

            const preview = document.createElement("div");

            preview.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            `;

            const largeImage = document.createElement("img");
            largeImage.src = img.src;

            largeImage.style.cssText = `
                max-width: 90%;
                max-height: 85%;
                object-fit: contain;
            `;

            const closeButton = document.createElement("button");
            closeButton.textContent = "×";

            closeButton.style.cssText = `
                position: absolute;
                top: 20px;
                right: 30px;
                font-size: 40px;
                color: white;
                background: none;
                border: none;
                cursor: pointer;
            `;

            closeButton.onclick = function () {
                preview.remove();
            };

            preview.onclick = function (event) {
                if (event.target === preview) {
                    preview.remove();
                }
            };

            preview.appendChild(largeImage);
            preview.appendChild(closeButton);
            document.body.appendChild(preview);

        });

    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            const preview = document.querySelector(
                'div[style*="rgba(0,0,0,0.9)"]'
            );
            if (preview) preview.remove();
        }
    });

});
