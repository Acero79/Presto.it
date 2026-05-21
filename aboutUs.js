let opener = document.querySelector('.opener');
let circle = document.querySelector('.circle');

let teachers = [
    {name: 'GunJack', description: 'Forza e resistenza sovrumane', url:'./Media/GunJack.webp'},
    {name: 'Hwoarang', description: 'Agilità e forza nelle gambe', url:'./Media/Hwoarang.jpg'},
    {name: 'Brian', description: 'Potenza allo stato puro', url:'./Media/Bryan.webp'},
    {name: 'King', description: 'Tecnica e agilità impressionanti', url:'./Media/King.jpg'},
];

teachers.forEach((personaggio)=>{
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url("${personaggio.url}")`;
    circle.appendChild(div);
});


let movedDivs = document.querySelectorAll('.moved');
let check = false;
let flipCard = document.querySelector('.flip-card');

opener.addEventListener('click', ()=>{
    if (!check){
        opener.style.transform = 'rotate(45deg)';
        movedDivs.forEach((moved, i)=> {
            let angle = (360 * i) / movedDivs.length;
            moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
        });
        check = true;
    } else {
        check = false;
        opener.style.transform = 'rotate(0deg)';
        movedDivs.forEach((moved)=> {
            moved.style.transform = `rotate(0deg) translate(0px)`;
        });
        flipCard.classList.add('d-none');

      
    }});

    let innerFace = document.querySelector('.inner-face');
    let cardName = document.querySelector('#cardName');
    let cardDescription = document.querySelector('#cardDescription');
    


    movedDivs.forEach((moved, i)=>{
    moved.addEventListener('click', ()=>{
        flipCard.classList.remove('d-none');
        let personaggio = teachers[i];
        innerFace.style.backgroundImage = `url(${personaggio.url})`;
        cardName.innerHTML = personaggio.name;
        cardDescription.innerHTML = personaggio. description;
    });
    });
