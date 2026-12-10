import {getTLevels, displayBookLevels} from './tourny-info.mjs';

//Booking Page
const dates = document.querySelector(".tournament-dates");
const level = document.querySelector("#level");
const data = await getTLevels();
displayBookLevels(data);

// trying to change the selected dates based on the level chosen
level.addEventListener('change', () => {

    if(!data){
        return;
    }
    const chosenLevel = data.find(item => item.name.toLowerCase() === level.value);

    dates.innerHTML = `
        <legend>Choose Your Duel Date</legend>
    `;

    if(chosenLevel){
        chosenLevel.singleDays.forEach((day,index) => {
            const label = document.createElement('label');
            const radio = document.createElement('input');

            radio.type = "radio";
            radio.name = "date";
            radio.value = day;
            radio.id=`day-${index}`;
            radio.required = true;

            label.setAttribute('for', `day-${index}`);
            label.appendChild(radio);
            label.append(` ${day}`);

            dates.appendChild(label);
        });
    }
})