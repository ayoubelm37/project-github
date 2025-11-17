// Simple interaction for the hero button
const actionButton = document.getElementById('actionButton');
const playButton = document.getElementById('playButton');
const output = document.getElementById('output');
const yearSpan = document.getElementById('year');

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
}

if (actionButton) {
    actionButton.addEventListener('click', () => {
        alert('Welcome Ayoub! This is your test website. 🎉');
    });
}

if (playButton && output) {
    playButton.addEventListener('click', () => {
        let money = 0;
        let log = [];

        while (money < 10) {
            log.push(`You have ${money} dollars`);
            money++;
        }

        log.push('Done! You reached 10 dollars.');
        output.textContent = log.join('\n');
    });
}