
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

function openImage(src) {
    modal.style.display = "flex";
    modalImg.src = src;
}

function closeModal() {
    modal.style.display = "none";
    modalImg.src = "";
}



