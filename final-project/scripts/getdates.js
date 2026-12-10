document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

document.addEventListener('DOMContentLoaded', () => {
    const stamp = document.getElementById('timestamp');
    if(stamp) {
        stamp.value = new Date().toISOString();
    }
});
