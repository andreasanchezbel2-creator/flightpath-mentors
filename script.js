// Page Navigation Functions
function showPathway(pathway) {
    // Hide all pathways
    document.querySelectorAll('.pathway-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active from all tabs
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });
    
    // Show selected pathway
    document.getElementById(pathway + '-pathway').classList.add('active');
    
    // Set active tab
    event.target.classList.add('active');
}

// Toggle Functions
function toggleStep(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('.toggle-icon');
    
    element.classList.toggle('active');
    content.classList.toggle('active');
}

function toggleOption(element) {
    const details = element.nextElementSibling;
    const icon = element.querySelector('.expand-icon');
    
    element.classList.toggle('active');
    details.classList.toggle('active');
}

function toggleSchool(element) {
    const details = element.nextElementSibling;
    const icon = element.querySelector('.expand-icon');
    
    element.classList.toggle('active');
    details.classList.toggle('active');
}

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const toggle = element.querySelector('.faq-toggle');
    
    element.classList.toggle('active');
    answer.classList.toggle('active');
}

// Replace the chat functionality section in your script.js with this:

// Enhanced Chat System
let chatOpen = false;
let chatHistory = [];
let mentorMood = 'friendly'; // Can change based on conversation

function openChat() {
    if (!chatOpen) {
        createChatWindow();
        chatOpen = true;
    } else {
        const chatWindow = document.getElementById('chat-window');
        chatWindow.style.display = chatWindow.style.display === 'none' ? 'block' : 'none';
    }
}

function createChatWindow() {
    const chatHTML = `
        <div id="chat-window" class="floating-chat">
            <div class="chat-header">
                <span>Captain Rodriguez - United Airlines</span>
                <span class="chat-status">● Online</span>
                <button onclick="closeChat()" class="close-btn">×</button>
            </div>
            <div class="chat-messages" id="chat-messages">
                <div class="chat-message mentor">
                    <strong>Captain Rodriguez:</strong>
                    <p>Hey there! I'm Captain Rodriguez, been flying with United for 12 years. Started just like you - wondering if someone like me could really make it in aviation. What's on your mind? 🛫</p>
                </div>
            </div>
            <div class="chat-typing" id="typing-indicator" style="display:none;">
                <span></span><span></span><span></span>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Type your message..." onkeypress="handleChatEnter(event)">
                <button onclick="sendChat()">Send</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', chatHTML);
}

function closeChat() {
    document.getElementById('chat-window').style.display = 'none';
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChat();
    }
}

function sendChat() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (message) {
        // Add to history
        chatHistory.push({type: 'student', message: message});
        
        // Add user message
        addChatMessage(message, 'student');
        
        // Clear input
        input.value = '';
        
        // Show typing indicator
        showTyping();
        
        // Generate contextual response
        setTimeout(() => {
            hideTyping();
            const response = generateMentorResponse(message);
            chatHistory.push({type: 'mentor', message: response});
            addChatMessage(response, 'mentor', 'Captain Rodriguez');
        }, 1000 + Math.random() * 1000); // Variable delay for realism
    }
}

function showTyping() {
    document.getElementById('typing-indicator').style.display = 'block';
}

function hideTyping() {
    document.getElementById('typing-indicator').style.display = 'none';
}

function addChatMessage(message, type, sender = '') {
    const messagesContainer = document.getElementById('chat-messages');
    const messageHTML = type === 'mentor' 
        ? `<div class="chat-message mentor"><strong>${sender}:</strong><p>${message}</p></div>`
        : `<div class="chat-message student"><p>${message}</p></div>`;
    
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Advanced response generation
function generateMentorResponse(message) {
    const lower = message.toLowerCase();
    const messageLength = message.length;
    
    // Check conversation context
    const isFirstQuestion = chatHistory.length <= 2;
    const previousTopics = chatHistory.map(h => h.message.toLowerCase()).join(' ');
    
    // Detect emotion/urgency
    const isWorried = /worried|scared|afraid|can't|never|impossible/i.test(message);
    const isExcited = /excited|love|amazing|dream|want/i.test(message);
    const isConfused = /\?|confused|understand|how|what|when/i.test(message);
    
    // Topic detection with contextual responses
    if (lower.includes('cost') || lower.includes('expensive') || lower.includes('money') || lower.includes('pay')) {
        const costResponses = [
            "Ah, the million dollar question - literally! 😅 Look, I won't sugarcoat it. Flight training runs $80-100k total. BUT - and this is huge - I paid maybe $20k out of pocket thanks to scholarships and working as a CFI. Want me to break down the real numbers?",
            "Money was my biggest fear too. My family couldn't help at all. But here's what changed everything: United Aviate scholarship covered 80% of my training. The catch? You gotta get into their partner schools first. Which school year are you in?",
            "Real talk - yes, it's expensive. But think of it as investing in a career that starts at $90k and goes up to $350k+. I know students who got creative with funding. Some military, some scholarships, some payment plans. What's your situation looking like?"
        ];
        return costResponses[Math.floor(Math.random() * costResponses.length)];
    }
    
    if (lower.includes('old') || lower.includes('age') || lower.includes('17') || lower.includes('18')) {
        if (previousTopics.includes('school')) {
            return "Good news - you can start ground school at any age! But yeah, FAA says 17 for private pilot license. Most of my mentees use junior/senior year for prep, then hit the ground running at 17. Smart to plan ahead like this.";
        }
        return "So the age thing is tricky. You need to be 17 to get your private license, 18 for commercial. But here's what I tell my students - use those younger years to ace your academics and visit airports. When did you first think about flying?";
    }
    
    if (lower.includes('school') || lower.includes('college') || lower.includes('university')) {
        if (isWorried) {
            return "Hey, I hear the stress in your question. College apps ARE overwhelming. But you know what? Aviation programs actually have higher acceptance rates than traditional majors. Auburn took 65% of applicants last year. Let's find YOUR fit school.";
        }
        return "Partner schools are key! I went to Arizona State - loved it. But Delaware State and Hampton are doing amazing things for diversity in aviation. Each has different vibes and costs. What matters most to you in a program?";
    }
    
    if (lower.includes('mentor') || lower.includes('help') || lower.includes('guide')) {
        return "That's literally why I'm here! I had zero pilots in my family, no connections. My mentor changed everything - showed me the hidden doors. I'm paying it forward. What specific part of the journey feels most unclear to you?";
    }
    
    if (lower.includes('female') || lower.includes('woman') || lower.includes('girl')) {
        return "Yes! We need more women in the cockpit - only 5% of pilots are female right now. But it's changing fast. I fly with amazing female captains who are absolute rockstars. WAI scholarships are VERY generous too. Want me to connect you with Captain Chen? She loves mentoring young women.";
    }
    
    if (lower.includes('black') || lower.includes('latino') || lower.includes('minority') || lower.includes('diverse')) {
        return "This is personal for me - I was often the only Latino in my flight classes. Not gonna lie, it was lonely sometimes. But that's WHY we're here, changing those numbers. Organizations like OBAP and LAPA have your back. You belong in that cockpit, trust me.";
    }
    
    // Handle short/casual messages
    if (messageLength < 15) {
        const casualResponses = {
            'hi': "Hey! What brings you here today?",
            'hello': "Hello! Great to meet you. What's got you thinking about aviation?",
            'thanks': "You're welcome! Any other questions bouncing around in your head?",
            'ok': "Cool. What else can I help you figure out?",
            'yes': "Awesome! Tell me more about what you're thinking.",
            'no': "No worries. What would be helpful to know instead?"
        };
        
        for (let key in casualResponses) {
            if (lower.includes(key)) {
                return casualResponses[key];
        }
        }
    }
    
    // Contextual follow-ups based on conversation history
    if (chatHistory.length > 4) {
        if (previousTopics.includes('scholarship') && !previousTopics.includes('timeline')) {
            return "Oh, and super important about those scholarships - remember you apply AFTER getting accepted to programs. Lots of students mess up that timing. When are you planning to start applications?";
        }
        
        if (previousTopics.includes('scared') || previousTopics.includes('worried')) {
            return "You know what? It's okay to feel overwhelmed. Every pilot I know felt that way at first. The difference is we didn't quit. One step at a time, yeah? What's the very next thing you need to figure out?";
        }
    }
    
    // Default contextual responses
    const defaultResponses = [
        "That's a great question! Tell me more about what's behind it - are you exploring aviation for yourself or someone else?",
        "Interesting! You know, every pilot's journey is different. What specifically about that concerns you?",
        "I love that you're thinking about this. The fact that you're asking these questions means you're already ahead of where I was at your stage. What made you start considering aviation?",
        "Good point. Let me share what I've seen work for students in similar situations. But first, what year are you in school?",
        "Hmm, that's something a lot of aspiring pilots wonder about. Can you give me a bit more context about your situation?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Enhanced chat styles
const enhancedChatStyles = `
<style>
.floating-chat {
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 380px;
    height: 500px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.15);
    display: flex;
    flex-direction: column;
    z-index: 1000;
}

.chat-header {
    background: #1e3a8a;
    color: white;
    padding: 1rem;
    border-radius: 10px 10px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.chat-status {
    font-size: 0.8rem;
    color: #10b981;
}

.close-btn {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0.8;
}

.close-btn:hover {
    opacity: 1;
}

.chat-messages {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
    background: #f9fafb;
}

.chat-message {
    margin-bottom: 1rem;
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.chat-message.student {
    text-align: right;
}

.chat-message.student p {
    background: #3b82f6;
    color: white;
    padding: 0.75rem 1rem;
    border-radius: 18px 18px 4px 18px;
    display: inline-block;
    max-width: 80%;
}

.chat-message.mentor p {
    background: white;
    padding: 0.75rem 1rem;
    border-radius: 4px 18px 18px 18px;
    display: inline-block;
    max-width: 85%;
    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

.chat-typing {
    padding: 0 1rem 1rem;
    display: flex;
    gap: 4px;
}

.chat-typing span {
    width: 8px;
    height: 8px;
    background: #999;
    border-radius: 50%;
    animation: typing 1.4s infinite;
}

.chat-typing span:nth-child(2) {
    animation-delay: 0.2s;
}

.chat-typing span:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes typing {
    0%, 60%, 100% { opacity: 0.3; transform: scale(0.8); }
    30% { opacity: 1; transform: scale(1); }
}

.chat-input-area {
    display: flex;
    padding: 1rem;
    border-top: 1px solid #e5e7eb;
    background: white;
    border-radius: 0 0 10px 10px;
}

.chat-input-area input {
    flex: 1;
    padding: 0.75rem;
    border: 1px solid #e5e7eb;
    border-radius: 20px;
    margin-right: 0.5rem;
    font-size: 0.95rem;
}

.chat-input-area input:focus {
    outline: none;
    border-color: #3b82f6;
}

.chat-input-area button {
    padding: 0.75rem 1.5rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    font-weight: 600;
}

.chat-input-area button:hover {
    background: #2563eb;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', enhancedChatStyles);

    

// Form Handling
document.addEventListener('DOMContentLoaded', function() {
    // Handle all forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your submission! We\'ll be in touch within 48 hours.');
            form.reset();
        });
    });
});

// Add floating chat styles
const chatStyles = `
<style>
.floating-chat {
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 350px;
    height: 450px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    display: flex;
    flex-direction: column;
    z-index: 1000;
}

.chat-header {
    background: #1e3a8a;
    color: white;
    padding: 1rem;
    border-radius: 10px 10px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.close-btn {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
}

.chat-messages {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
}

.chat-message {
    margin-bottom: 1rem;
}

.chat-message.student {
    text-align: right;
}

.chat-message.student p {
    background: #e0e7ff;
    padding: 0.75rem;
    border-radius: 10px;
    display: inline-block;
}

.chat-input-area {
    display: flex;
    padding: 1rem;
    border-top: 1px solid #e5e7eb;
}

.chat-input-area input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #e5e7eb;
    border-radius: 5px 0 0 5px;
}

.chat-input-area button {
    padding: 0.5rem 1rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 0 5px 5px 0;
    cursor: pointer;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', chatStyles);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && document.querySelector(targetId)) {
            e.preventDefault();
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active states to navigation based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// Mobile menu toggle (for responsive design)
function createMobileMenu() {
    const nav = document.querySelector('.nav-container');
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.innerHTML = '☰';
    menuButton.onclick = toggleMobileMenu;
    nav.appendChild(menuButton);
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-active');
}

// Initialize mobile menu if screen is small
if (window.innerWidth <= 768) {
    createMobileMenu();
}

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
        createMobileMenu();
    } else if (window.innerWidth > 768) {
        const mobileButton = document.querySelector('.mobile-menu-toggle');
        if (mobileButton) mobileButton.remove();
    }
});

// Analytics placeholder (for future implementation)
function trackEvent(category, action, label) {
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
    // Add actual analytics code here when ready
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('Button', 'Click', this.textContent);
    });
});
