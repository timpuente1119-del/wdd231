const modal = document.querySelector('#membershipDetails');

export function showMembership(level){
    modal.innerHTML = `
        <button class="dialog-btn" id="close"></button>
        <h2>${level.name} Membership</h2>
        <h3>Benefits include: </h3>
        <ul>
            ${level.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
        
        </ul>
        <p>Cost: ${level.cost}</p>
    `;
    modal.showModal();
    const closeModal=document.querySelector(".dialog-btn");
    closeModal.addEventListener('click',() => {
        modal.close();
    });
}



modal.addEventListener('click', (event) => {
    if (event.target === modal){
        modal.close();
    }
});