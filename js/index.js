function copyEmail() {
    const email = document.getElementById("email").innerText;
    navigator.clipboard.writeText(email).then(() => {
        const msg = document.getElementById("copy-msg");
        msg.style.display = "inline";
        setTimeout(() => {
            msg.style.display = "none";
        }, 2000); // message disappears after 2 seconds
    });
}
let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    // Only apply on mobile screens
    if (window.innerWidth <= 768) {
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down → hide header
            header.style.top = "-100px"; // hide header
        } else {
            // Scrolling up → show header
            header.style.top = "0";
        }
    } else {
        // On desktop, always show header
        header.style.top = "0";
    }

    lastScroll = currentScroll;
});
