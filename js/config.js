
const appConfig = {
    whatsappNumber: "+917828207972" // Update this with your actual WhatsApp number
};

document.addEventListener("DOMContentLoaded", () => {
    const chatBtns = document.querySelectorAll(".whatsapp-chat-btn");
    chatBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const message = encodeURIComponent("Hello, I want to plan a trip to Ujjain.");
            window.open(`https://wa.me/${appConfig.whatsappNumber}?text=${message}`, "_blank");
        });
    });
});

