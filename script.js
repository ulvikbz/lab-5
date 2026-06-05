const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    date: new Date().toLocaleString('uk-UA')
};

localStorage.setItem('lab5BrowserInfo', JSON.stringify(browserInfo));

const footer = document.querySelector('footer');
const savedInfo = JSON.parse(localStorage.getItem('lab5BrowserInfo'));

if (footer && savedInfo) {
    const info = document.createElement('p');
    info.textContent = `Браузер: ${savedInfo.platform}; мова: ${savedInfo.language}; час: ${savedInfo.date}`;
    footer.appendChild(info);
}

const commentsList = document.getElementById('commentsList');

fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
    .then(response => response.json())
    .then(comments => {
        comments.slice(0, 3).forEach(comment => {
            const card = document.createElement('article');
            card.className = 'comment-card';
            card.innerHTML = `<h3>${comment.name}</h3><p>${comment.body}</p>`;
            commentsList.appendChild(card);
        });
    })
    .catch(() => {
        commentsList.textContent = 'Коментарі тимчасово не завантажились.';
    });

const themeToggle = document.getElementById('themeToggle');
const hour = new Date().getHours();

function setTheme(theme) {
    document.body.classList.toggle('night-theme', theme === 'night');
    localStorage.setItem('lab5Theme', theme);
}

const savedTheme = localStorage.getItem('lab5Theme');
setTheme(savedTheme || (hour >= 7 && hour < 21 ? 'day' : 'night'));

themeToggle.addEventListener('click', () => {
    const isNight = document.body.classList.contains('night-theme');
    setTheme(isNight ? 'day' : 'night');
});
