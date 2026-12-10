import { participants } from "../data/participants.mjs";

const localPlayers = participants.filter(p => p.level === "Local");
const statePlayers = participants.filter(p => p.level ==="State");
const nationalPlayers = participants.filter(p => p.level === "National");

const tableContainer = document.querySelector("#participants");

const displayPlayers = (level, players) => {
    const group = document.createElement('section');
    
    group.innerHTML = `
        
        <table>
            <thead>
                <tr>
                    <th>Level</th>
                    <th>Name</th>
                    <th>Nickname</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
            </tbody>
        </table>
    `;
    const tbody = group.querySelector('tbody');
    players.forEach((player) => {
        let tr = document.createElement('tr');
        let levelCell = document.createElement('td');
        let name = document.createElement('td');
        let date = document.createElement('td');
        let nickName = document.createElement('td');

        levelCell.textContent = `${player.level}`;
        name.textContent = `${player.name}`;
        date.textContent = `${player.date}`;
        nickName.textContent = `${player.nickname}`;

        tr.append(levelCell, name, nickName, date);
        tbody.appendChild(tr);


    });

    tableContainer.appendChild(group);
};

displayPlayers("Local", localPlayers);
displayPlayers("State", statePlayers);
displayPlayers("National", nationalPlayers);

