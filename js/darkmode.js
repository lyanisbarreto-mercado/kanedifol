let current = "css/style.css";
let darkMode = document.getElementById('dark-mode');

function toggleMode() {
    darkMode.textContent = ''
    let style = document.getElementById('style');
    if (current === "css/style.css") {
        style.href = "css/darkmode.css";
        darkMode.textContent = 'Light Mode';

        current = "css/darkmode.css";
    } else if (current === "css/darkmode.css") {
        style.href = "css/style.css";
        current = "css/style.css";
        darkMode.textContent = 'Dark Mode';
    }
}