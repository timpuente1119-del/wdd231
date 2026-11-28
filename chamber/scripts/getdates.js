document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

// const params = new URLSearchParams(window.location.search)

document.addEventListener('DOMContentLoaded', () => {
    const stamp = document.getElementById('timestamp');
    if(stamp) {
        stamp.value = new Date().toISOString();
    }
});

