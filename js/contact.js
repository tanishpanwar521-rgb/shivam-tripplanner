
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("mainContactForm");
    
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = contactForm.querySelector("button[type=\"submit\"]");
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            const formData = {
                name: document.getElementById("contactName")?.value || "",
                email: document.getElementById("contactEmail")?.value || "",
                phone: document.getElementById("contactPhone")?.value || "",
                message: document.getElementById("contactMessage")?.value || "",
                type: "Contact Form"
            };

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("Thank you! Your message has been sent successfully. We will get back to you soon.");
                    contactForm.reset();
                } else {
                    alert("Oops! Something went wrong. Please try again.");
                }
            } catch (error) {
                console.error("Error:", error);
                alert("Oops! Could not connect to the server. Please try again later.");
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

