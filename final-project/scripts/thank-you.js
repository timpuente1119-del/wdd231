const getString = window.location.search;
const formInfo = new URLSearchParams(getString);

const levelRaw = formInfo.get('level');
const capitalLevel = levelRaw.charAt(0).toUpperCase() + levelRaw.slice(1);

document.querySelector('#results').innerHTML = `
    <p> First Name: ${formInfo.get('first')} </p>
    <p> Last Name: ${formInfo.get('last')}</p>
    <p> Email: ${formInfo.get('email')}</p>
    <p> Mobile Number: ${formInfo.get('phone-number')}</p>
    <p> Tournament Level: ${formInfo.get('level')}</p>
    <p> Nickname: ${formInfo.get('nickname')}</p>
    <p> Current Date: ${formInfo.get('timestamp')}</p>
    
`;
// this is to append to participants.mjs
const newDeulist = {
    name: `${formInfo.get('first')} ${formInfo.get('last')}`,
    level: capitalLevel,
    date: formInfo.get('date'),
    nickname: formInfo.get('nickname')
};

const currentDuelists = JSON.parse(localStorage.getItem('newParticipants')) || [];
const exists = currentDuelists.some(
    p => p.name === newDeulist.name && p.level === newDeulist.level && p.date === newDeulist.date
);

if(!exists){
    currentDuelists.push(newDeulist);
    localStorage.setItem('newParticipants', JSON.stringify(currentDuelists));
}