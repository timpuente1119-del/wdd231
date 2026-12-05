import {interests} from "../data/interests.mjs"

const cards = document.querySelector('#interests');

const displayInterests = (interests) => {
    interests.forEach((interest) => {
        let card = document.createElement('section');
        let name = document.createElement('h2');
        let figure = document.createElement('figure');
        let img = document.createElement('img');
        let address = document.createElement('address');
        let description = document.createElement('p');
        let learnBtn = document.createElement('button');

        name.textContent = `${interest.name}`;

        img.setAttribute('src', interest.photoURL);
        img.setAttribute('alt', `Logo of ${interest.name}`);
        img.setAttribute('loading', 'lazy');
        img.setAttribute('width', '300');
        img.setAttribute('height', '200');
        figure.appendChild(img);
        address.textContent = ` ${interest.address}`;
        description.textContent = `${interest.description}`;


        
        learnBtn.textContent = "Learn More";
        learnBtn.type = 'button';

        card.appendChild(name);
        card.appendChild(figure);
       
        card.appendChild(address);
        card.appendChild(description);
        card.appendChild(learnBtn);

        cards.appendChild(card);
    });
    

};
displayInterests(interests);

// making the welcome message dynamic based on dates last visited
const lastVisit = localStorage.getItem('lastVisit');

const currentVisit = new Date();
localStorage.setItem('lastVisit', currentVisit);
const welcome = document.querySelector('#welcome');

if(lastVisit == null){
    welcome.textContent = "Welcome! Let us know if you have any questions.";  

}else{
    const lastVisitDate = new Date(lastVisit);
    const days = Math.floor((currentVisit - lastVisitDate) / (1000 * 60 * 60 *24));
    if( days < 1){
        welcome.textContent = "Back so soon! Awesome!";

    }else if(days == 1){
        welcome.textContent = `You last visited ${days} day ago.`
    }else{
        welcome.textContent = `You last visited ${days} days ago.`
    }
}