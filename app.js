// Theme Color Data Object
const themes = [
    {
        bg: '#FAD97F',
        gradient: 'linear-gradient(135deg, #f6d365, #fda085)',
        btn: '#f6bd1eff'
    },
    {
        bg: '#A0E7E5',
        gradient: 'linear-gradient(135deg, #1E3C72, #2A5298)',
        btn: '#68f5f0ff'
    },
    {
        bg: '#B4F8C8',
        gradient: 'linear-gradient(135deg, #FBC2EB, #A6C1EE)',
        btn: '#45fe7dff'
    },
    {
        bg: '#FFAEBC',
        gradient: 'linear-gradient(135deg, #89F7FE, #66A6FF)',
        btn: '#f9899cff'
    },
    {
        bg: '#CDB4DB',
        gradient: 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(173,216,230,0.6))',
        btn: '#c767ffff'
    }
];

// DOM Elements
const circles = document.querySelectorAll('.circle, .circle2');
const btn = document.querySelector('.btn');
const colorOptions = document.querySelectorAll('.color-option');
const loginForm = document.getElementById('loginForm');

// Event Listener for Theme Options
colorOptions.forEach((option) => {
    option.addEventListener('click', (e) => {
        const themeIndex = e.target.getAttribute('data-index');
        
        // Apply Color Theme
        applyTheme(themeIndex);
        
        // Update Active Indicator Class
        updateActiveOption(e.target);
    });
});

// Theme Switch Logic Function
function applyTheme(index) {
    const selectedTheme = themes[index];
    
    if (!selectedTheme) return;

    // Root Variables Dynamic CSS Update
    document.documentElement.style.setProperty('--bg-color', selectedTheme.bg);
    document.documentElement.style.setProperty('--btn-color', selectedTheme.btn);
    document.documentElement.style.setProperty('--circle-gradient', selectedTheme.gradient);
}

// Active State Helper Function
function updateActiveOption(selectedElement) {
    colorOptions.forEach(opt => opt.classList.remove('active'));
    selectedElement.classList.add('active');
}

// Form Submit Validation & Feedback Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        // Subtle Button Animation Feedback on Submit
        btn.innerText = "Logging in...";
        btn.style.opacity = "0.8";

        setTimeout(() => {
            alert(`Logged in successfully with: ${email}`);
            btn.innerText = "Login";
            btn.style.opacity = "1";
            loginForm.reset();
        }, 1200);
    }
});