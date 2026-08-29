
document.addEventListener("DOMContentLoaded", () => {
    const newsletterForms = document.querySelectorAll(".newsletter-form");
    
    newsletterForms.forEach(form => {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector("input[type=\"email\"]");
            if (!emailInput || !emailInput.value) return;

            const submitBtn = form.querySelector("button[type=\"submit\"]");
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Wait...";
            submitBtn.disabled = true;

            const formData = {
                name: "Subscriber",
                email: emailInput.value,
                phone: "N/A",
                message: "Subscribed to newsletter",
                type: "Newsletter Subscription"
            };

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("Thank you for subscribing!");
                    form.reset();
                } else {
                    alert("Subscription failed. Try again.");
                }
            } catch (error) {
                console.error("Error:", error);
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    });
});

