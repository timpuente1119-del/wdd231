import {interests} from "../data/interests.mjs"

const cards = document.querySelector('#interests');

const displayInterests = (interests) => {
    interests.forEach((interest) => {
        let card = document.createElement('section');
        let name = document.createElement('h2');
        let figure = document.createElement('figure');
        let address = document.createElement('p');
        let description = document.createElement('p');
        let learnBtn = document.createElement('button');

        name.textContent = `${interest.name}`;
        figure.setAttribute('src', interest.photoURL);
        figure.setAttribute('alt', `Logo of ${interest.name}`);
        figure.setAttribute('loading', 'lazy');
        figure.setAttribute('width', '300');
        figure.setAttribute('height', '200');
        
        learnBtn.textContent = "Learn More";
        learnBtn.type = 'button';
    });
    

};