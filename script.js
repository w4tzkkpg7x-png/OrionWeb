const download = document.getElementById("download");

if (download) {
    download.addEventListener("click", () => {
        window.location.href = "download.html";
    });
}

const installGuide = document.getElementById("installGuide");

if (installGuide) {
    installGuide.addEventListener("click", () => {
        window.location.href = "installGuide.html";
    });
}