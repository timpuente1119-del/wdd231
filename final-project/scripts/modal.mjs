const modal = document.querySelector("#tournament-details");

export function showLevel(level){
    modal.innerHTML = `
        <button class="dialog-btn" id="close"></button>
        <h2>${level.name}</h2>
        <h3>Prize includes:</h3>
        <ul>
            ${level.prizes.map(prize => `<li>${prize}</li>`).join('')}
        </ul>
        <p>Fee: ${level.fee}</p>
    `;

    modal.showModal();
    const closeModal= document.querySelector(".dialog-btn");
    closeModal.addEventListener('click', () => {
        modal.close();
    });
}

modal.addEventListener('click', (event) => {
    if(event.target === modal){
        modal.close();
    }
});