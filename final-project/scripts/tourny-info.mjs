import {showLevel} from "./modal.mjs"

const url = 'https://timpuente1119-del.github.io/wdd231/final-project/data/tournament-levels.json'
const cards = document.querySelector('.tournament-info');

export async function getTLevels(){
    try{
        const response = await fetch(url);
        if(response.ok){
        const data = await response.json();
        return data.levels;
        } else{
            throw new Error(await response.text())
        }
    } catch (error) {
        console.error('Error fetching tournament levels:', error);
    }
}

export const displayHomeLevels = (levels) => {
    if(!levels){
        console.error("No tournament levels data to display");
        return;
    }
    levels.forEach((level) => {
        let card = document.createElement('section');
        let levelName = document.createElement('h3');
        let levelDates = document.createElement('p');


        levelName.textContent = `${level.name} Tournament`;
        levelDates.textContent = `Dates: ${level.dates}`;
        card.classList.add(level.name.toLowerCase());
        card.appendChild(levelName);
        card.appendChild(levelDates);
        cards.appendChild(card);
        })
}

export const displayBookLevels = (levels) => {
    
    if(!levels){
        console.error("No tournament levels data to display");
        return;
    }
    levels.forEach((level) => {
        
        let card = document.createElement('section');
        let levelName = document.createElement('h3');
        let learnBtn = document.createElement('button');

       
               levelName.textContent =`${level.name}`;
               learnBtn.textContent = "Learn More";
               learnBtn.type = 'button';
       
               card.classList.add(level.name.toLowerCase());
       
               
               
               learnBtn.addEventListener('click', () => {
                   showLevel(level);
               });
               card.appendChild(levelName);
               card.appendChild(learnBtn);
               cards.appendChild(card);
        });
    }
