let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logo = document.querySelector('.logo');

window.addEventListener('scroll', () => {
    let scrolled = window.scrollY;

    if (scrolled > 0) {
        navbar.classList.remove('bg-body-tertiary');
        navbar.classList.add('bg-black');
        links.forEach( (link)=>{
            link.style.color = 'var(--white)';
        });
        logo.src = 'http://127.0.0.1:5500/Media/Orma-R.png';
    } else {
        navbar.classList.add('bg-body-tertiary');
        navbar.classList.remove('bg-black');
        links.forEach( (link)=>{
            link.style.color = 'var(--cer)';
        });
        logo.src = 'http://127.0.0.1:5500/Media/Orma.png';
    }
});

let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');
let confirm = true;

function createIntervall (n, element, time){
let counter = 0;
let interval = setInterval(()=>{
    if(counter < n){
        counter++
        element.innerHTML = counter;
    }
    else{
        clearInterval(interval);

    }
},time);

setTimeout(()=>{
    confirm = true;
}, 8000);
}



let observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting && confirm){
            createIntervall(100, firstNumber, 100);
            createIntervall(200, secondNumber, 50);
            createIntervall(300, thirdNumber, 40);
            confirm = false;


        }});

});
observer.observe(firstNumber);

let reviews = [
    {user: 'Giovanni', description: `Miglior sito visitato finora`, rank:5 },
    {user: 'Fabio', description: `Sito da migliorare ma sulla buona strada`, rank:4 },
    {user: 'Valentino', description: `Sito nella media senza infamia e senza lodi`, rank:3 },
    {user: 'Antonio', description: `C'è di meglio`, rank:2 },
    {user: 'Arianna', description: `Meglio visitare altri siti più interessanti`, rank:1 },

]

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((recensione)=>{
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
    <div class="card-review">
        <p class="lead text-center">${recensione.description}</p>
        <p class="h3 text-center">${recensione.user}</p>
        <div class="d-flex justify-content-center star">
         </div>

      </div>
    `;
    swiperWrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');

stars.forEach((star, index)=>{

    for(let i = 1; i<= reviews[index].rank; i++){
        let icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-star');
        star.appendChild(icon);

    }

    let difference = 5 - reviews[index].rank;

    for(let i = 1; i<= difference; i++){
        let icon = document.createElement('i');
        icon.classList.add('fa-regular', 'fa-star');
        star.appendChild(icon);

    }
});



const swiper = new Swiper('.swiper', {
  // Optional parameters
   effect: "flip",
  grabCursor: true,
   loop: true,
  
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

   autoplay: {
        delay: 2500,},
        

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});