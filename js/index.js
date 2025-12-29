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
