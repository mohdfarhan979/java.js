let btn = document.querySelector('#btn');

let counter = 0;

btn.addEventListener('click', () => {
    console.log(`counter = ${counter++}`);
});