function bounce(el){el.style.transform='scale(1.3)';setTimeout(()=>el.style.transform='scale(1)',150);} 

document.addEventListener('DOMContentLoaded', function () {

    const mainContent = document.querySelector('.main-content');
    const postFeed = document.getElementById('post-feed');
    const chatContainer = document.getElementById('chat-container');
    const slidePanels = document.querySelectorAll('.slide-panel');
    const chatButton = document.querySelector('.corner-btn.chat');
    const chatListItems = document.querySelectorAll('.list-item');

document.querySelectorAll('.fa-heart').forEach(btn=>{
    btn.addEventListener('click',()=>{
        btn.classList.toggle('liked');
        bounce(btn);
        if(btn.classList.contains('liked')){
            btn.classList.remove('fa-regular');
            btn.classList.add('fa-solid');
            btn.style.color = '#e63946';
        } else {
            btn.classList.add('fa-regular');
            btn.classList.remove('fa-solid');
            btn.style.color = '';
        }
    });
});

document.querySelectorAll('.fa-comment').forEach(btn=>{
    btn.addEventListener('click',()=>{
        bounce(btn);
        alert('Open comments section...');
    });
});

document.querySelectorAll('.fa-share').forEach(btn=>{
    btn.addEventListener('click',()=>{
        bounce(btn);
        alert('Share options...');
    });
});
// CHAT TOGGLE
    chatButton.addEventListener('click', () => {
        slidePanels.forEach(p => p.classList.remove('active'));

        const isChatActive = chatContainer.style.display === 'flex';
        if (isChatActive) {
            chatContainer.style.display = 'none';
            postFeed.style.display = 'block';
            mainContent.classList.remove('chat-active');
        } else {
            postFeed.style.display = 'none';
            chatContainer.style.display = 'flex';
            mainContent.classList.add('chat-active'); 
        }
    });

    document.addEventListener('DOMContentLoaded', function () {
        const storyItems = document.querySelectorAll('.story-item');
        const previewBox = document.getElementById('story-preview');

        storyItems.forEach(item => {
            item.addEventListener('click', function () {
                const username = this.dataset.username;
                const isSeen = this.dataset.seen === 'true';

                if (username === 'You') {
                    previewBox.className = 'alert alert-primary mb-4';
                    previewBox.innerHTML = `<strong>Add Your Story</strong><p class="mt-2">Click to create a new story.</p>`;
                } else {
                    previewBox.className = 'alert alert-success mb-4';
                    previewBox.innerHTML = `<strong>${username}'s Story</strong><p class="mt-2">Viewing ${username}'s latest story.</p>`;

                    if (!isSeen) {
                        const avatar = this.querySelector('.story-avatar');
                        avatar.classList.remove('ring-unseen');
                        avatar.classList.add('ring-seen');
                        this.querySelector('.story-name').classList.remove('unseen');
                        this.querySelector('.story-name').classList.add('seen');
                        this.dataset.seen = 'true';
                    }
                }
            });
        });
    });
    
// INTERACTIVE PANELS
const buttons = document.querySelectorAll('.corner-btn');
const panels = document.querySelectorAll('.slide-panel');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.panel);
        panels.forEach(p => { if (p !== target) p.classList.remove('active'); });
        target.classList.toggle('active');
    });
});

// STORY INTERACTIONS
let currentStory = 0;
const totalStories = 5;
const storyDuration = 4000;
let progress = 0;
let progressInterval;
const progressBar = document.getElementById('storyProgress');
const container = document.getElementById('storiesContainer');

// Add tap zones dynamically
document.querySelectorAll('.story-card').forEach(card => {
    let left = document.createElement('div');
    left.className = 'tap-left';
    let right = document.createElement('div');
    right.className = 'tap-right';
    card.appendChild(left);
    card.appendChild(right);

    left.addEventListener('click', () => showStory(currentStory - 1));
    right.addEventListener('click', () => showStory(currentStory + 1));
});

function startProgress() {
    clearInterval(progressInterval);
    progress = 0;
    progressInterval = setInterval(() => {
        progress += 100 / (storyDuration / 100);
        progressBar.style.width = progress + '%';
        if (progress >= 100) showStory(currentStory + 1);
    }, 100);
}

function showStory(index) {
    if (index < 0) index = 0;
    if (index >= totalStories) index = totalStories - 1;

    currentStory = index;
    const targetCard = document.querySelector(`.story-card[data-index='${index}']`);
    targetCard.scrollIntoView({ behavior: 'smooth' });

    startProgress();
}

showStory(0);

// Close button functionality
document.getElementById('closeStory').addEventListener('click', () => {
    document.getElementById('storyOverlay').style.display = 'none';
});

// Open story overlay when any story-item is clicked
document.querySelectorAll('.story-item').forEach(item => {
    item.addEventListener('click', () => {
        document.getElementById('storyOverlay').style.display = 'block';
    });
});

 // CHAT LIST INTERACTION
    chatListItems.forEach(item => {
        item.addEventListener('click', function() {
            const username = this.dataset.user;
            const avatarSrc = this.querySelector('img').src;

            chatListItems.forEach(i => i.classList.remove('active-chat'));
            this.classList.add('active-chat');

            this.querySelector('.unread-dot').classList.add('hidden');

            document.getElementById('convo-name').textContent = username;
            document.getElementById('convo-avatar').src = avatarSrc;

            const messagesArea = document.getElementById('messages-area');
            messagesArea.innerHTML = `
                <div class="message other">
                    <div class="message-bubble">Hello ${username}, what amazing birds did you spot today?</div>
                </div>
                <div class="message me">
                    <div class="message-bubble">I saw a few warblers! Chirp chirp!</div>
                </div>
            `;

            messagesArea.scrollTop = messagesArea.scrollHeight; 
        });
    });
});


