const galleryItems = [...document.querySelectorAll(".gallery-item")];

let currentIndex = 0;

const modal = document.querySelector(".gallery-modal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.querySelector(".close-modal");

function openModal(index){

    currentIndex = index;

    const item = galleryItems[index];

    modal.classList.add("active");

    modalImage.src = item.dataset.image;
    modalTitle.textContent = item.dataset.title;
    modalCategory.textContent = item.dataset.category;
    modalDescription.textContent = item.dataset.description;

}

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        openModal(index);

    });

});

closeModal.addEventListener("click", () => {

    modal.classList.remove("active");

});

const btnPrev = document.querySelector(".prev-photo");
const btnNext = document.querySelector(".next-photo");

btnNext.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= galleryItems.length){

        currentIndex = 0;

    }

    openModal(currentIndex);

});

btnPrev.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = galleryItems.length - 1;

    }

    openModal(currentIndex);

});

modal.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.classList.remove("active");

    }

});

document.addEventListener("keydown", (e) => {

    if(!modal.classList.contains("active")) return;

    if(e.key === "Escape"){

        modal.classList.remove("active");

    }

    if(e.key === "ArrowRight"){

        btnNext.click();

    }

    if(e.key === "ArrowLeft"){

        btnPrev.click();

    }

});