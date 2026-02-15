let homeScore = 0;
let guestScore = 0;

const homeEl = document.getElementById("home-score");
const guestEl = document.getElementById("guest-score");

function addScore(team, points) {
    if (team === 'home') {
        homeScore += points;
        homeEl.textContent = homeScore;
    } else {
        guestScore += points;
        guestEl.textContent = guestScore;
    }
    highlightLeader();
}

function highlightLeader() {
    // Убираем подсветку у обоих
    homeEl.parentElement.classList.remove("highlight");
    guestEl.parentElement.classList.remove("highlight");

    // Добавляем тому, у кого больше
    if (homeScore > guestScore) {
        homeEl.parentElement.classList.add("highlight");
    } else if (guestScore > homeScore) {
        guestEl.parentElement.classList.add("highlight");
    }
}

function resetGame() {
    homeScore = 0;
    guestScore = 0;
    homeEl.textContent = 0;
    guestEl.textContent = 0;
    homeEl.parentElement.classList.remove("highlight");
    guestEl.parentElement.classList.remove("highlight");
}
