let imgContainer = Array.from(document.querySelectorAll('.img_container img'));
let previewBody = document.querySelector('.previewBody');
let previewImage = document.querySelector('.previewImage img');
let cross = document.querySelector('.cross');
let next = document.querySelector('.next');
let prev = document.querySelector('.prev');

let index = 0;
imgContainer.map((item, i) => {
    item.addEventListener('click', () => {
        previewBody.classList.add('active');
        index = i;
        previewImage.src = imgContainer[index].src;
    });
});

next.addEventListener('click', () => {
    index++;
    if (index > imgContainer.length - 1) {
        index = 0;
    }
    previewImage.src = imgContainer[index].src;
});

prev.addEventListener('click', () => {
    index--;
    if (index < 0) {
        index = imgContainer.length - 1;
    }
    previewImage.src = imgContainer[index].src;
});

cross.addEventListener('click', () => {
    previewBody.classList.remove('active');
});
