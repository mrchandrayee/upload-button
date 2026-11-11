const btn = document.getElementById("uploadBtn");
const progress = document.getElementById("progress");
const btnText = document.getElementById("btnText");

btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.classList.remove("glow");
    btnText.textContent = "Uploading...";

    let percent = 0;

    const interval = setInterval(() => {
        percent += Math.random() * 12;
        if (percent >= 100) {
            percent = 100;
            clearInterval(interval);

            btnText.innerHTML = "✔ Uploaded";
            btn.style.background = "linear-gradient(135deg, #00c853, #64dd17)";
        }

        progress.style.width = percent + "%";
    }, 300);
});