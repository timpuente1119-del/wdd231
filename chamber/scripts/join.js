import {showMembership} from "./modal.mjs"

const url = 'https://timpuente1119-del.github.io/wdd231/chamber/data/membership-levels.json'
const cards = document.querySelector('#membership');

async function getMembership(){
    const response = await fetch(url);
    const data = await response.json();
    // console.table(data.prophets);
    displayMembership(data.levels);
}


const displayMembership = (levels) => {
    levels.forEach((level) => {
        let card = document.createElement('section');
        let levelName = document.createElement('h2');
        let learnBtn = document.createElement('button');

        levelName.textContent =`${level.name} Membership`;
        learnBtn.textContent = "Learn More";
        learnBtn.type = 'button';

        card.classList.add(level.name.toLowerCase());

        
        
        learnBtn.addEventListener('click', () => {
            showMembership(level);
        });
        card.appendChild(levelName);
        card.appendChild(learnBtn);
        cards.appendChild(card);
    });
};
getMembership();