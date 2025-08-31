let isScanning = false;
let scanProgress = 0;
let scanInterval;
let touchStartTime = null;
let isPressing = false;

// Arabic letters for random selection
const arabicLetters = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'];
const englishLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

// Navigation functions
function goHome() {
    window.location.href = 'index.html';
}

// Love scanning functions with continuous press
function startLoveScan() {
    if (isScanning) return;
    
    isPressing = true;
    isScanning = true;
    scanProgress = 0;
    touchStartTime = Date.now();
    
    // Hide instructions
    const instructions = document.getElementById('instructions');
    if (instructions) {
        instructions.style.display = 'none';
    }
    
    // Show love magic circles
    showLoveMagicCircles();
    
    // Show heart particles
    showHeartParticles();
    
    // Show scanning status
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'block';
    }
    
    // Start scanning animation
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.add('love-scanning');
    }
    
    // Start progress animation
    scanInterval = setInterval(() => {
        if (!isPressing) {
            // User stopped pressing, show failure message
            stopLoveScanWithFailure();
            return;
        }
        
        scanProgress += 1;
        updateLoveScanProgress();
        
        if (scanProgress >= 100) {
            clearInterval(scanInterval);
            setTimeout(() => {
                completeLoveScan();
            }, 500);
        }
    }, 50); // Faster progress for better UX
}

function stopLoveScanWithFailure() {
    clearInterval(scanInterval);
    isScanning = false;
    isPressing = false;
    
    // Hide scanning elements
    hideLoveMagicCircles();
    hideHeartParticles();
    
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'none';
    }
    
    // Remove scanning class
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.remove('love-scanning');
    }
    
    // Show failure message
    showLoveFailureMessage();
}

function showLoveFailureMessage() {
    const resultModal = document.getElementById('result-modal');
    const resultLetter = document.getElementById('result-letter');
    const letterBox = document.getElementById('letter-box');
    const resultDescription = document.getElementById('result-description');
    
    if (resultLetter) resultLetter.textContent = '✗';
    if (resultLetter) {
        resultLetter.style.color = '#FF0000';
        resultLetter.style.textShadow = '0 0 20px #FF0000';
    }
    if (resultDescription) {
        resultDescription.textContent = 'يجب الضغط المستمر على البصمة حتى اكتمال البحث عن الحب';
    }
    
    if (resultModal) {
        resultModal.style.display = 'flex';
        setTimeout(() => {
            letterBox.classList.add('letter-reveal');
            resultModal.classList.add('show');
        }, 100);
    }
}

function showLoveMagicCircles() {
    const circles = document.querySelectorAll('.magic-circle');
    circles.forEach((circle, index) => {
        circle.style.display = 'block';
        circle.style.animationDelay = `${index * 0.3}s`;
    });
}

function hideLoveMagicCircles() {
    const circles = document.querySelectorAll('.magic-circle');
    circles.forEach(circle => {
        circle.style.display = 'none';
    });
}

function showHeartParticles() {
    const heartParticles = document.getElementById('heart-particles');
    if (heartParticles) {
        heartParticles.style.display = 'block';
        
        const hearts = document.querySelectorAll('.heart-particle');
        hearts.forEach((heart, index) => {
            setTimeout(() => {
                heart.style.animation = `heart-float 2s ease-in-out infinite`;
                heart.style.animationDelay = `${index * 0.2}s`;
            }, index * 100);
        });
    }
}

function hideHeartParticles() {
    const heartParticles = document.getElementById('heart-particles');
    if (heartParticles) {
        heartParticles.style.display = 'none';
    }
}

function updateLoveScanProgress() {
    // Update progress bar
    const progressBar = document.getElementById('scan-progress');
    if (progressBar) {
        progressBar.style.height = `${scanProgress}%`;
    }
    
    // Update progress ring
    const progressRing = document.querySelector('#progress-ring circle');
    if (progressRing) {
        const circumference = 628;
        const strokeDasharray = `${(scanProgress / 100) * circumference} ${circumference}`;
        progressRing.style.strokeDasharray = strokeDasharray;
    }
    
    // Update progress text
    const progressPercent = document.getElementById('progress-percent');
    if (progressPercent) {
        progressPercent.textContent = scanProgress;
    }
    
    // Add love scanning effects
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.style.boxShadow = `0 0 ${20 + scanProgress}px var(--neon-pink), 0 0 ${40 + scanProgress * 2}px var(--neon-purple)`;
    }
}

function completeLoveScan() {
    isScanning = false;
    isPressing = false;
    
    // Hide scanning status
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'none';
    }
    
    // Hide magic circles and heart particles
    hideLoveMagicCircles();
    hideHeartParticles();
    
    // Remove scanning class
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.remove('love-scanning');
    }
    
    // Generate random letter (mix of Arabic and English)
    const allLetters = [...arabicLetters, ...englishLetters];
    const randomLetter = allLetters[Math.floor(Math.random() * allLetters.length)];
    
    // Show surprise animation first
    showSurpriseAnimation(() => {
        showLoveResult(randomLetter);
    });
}

function showSurpriseAnimation(callback) {
    const resultModal = document.getElementById('result-modal');
    const surpriseAnimation = document.getElementById('surprise-animation');
    
    if (resultModal) resultModal.style.display = 'flex';
    if (surpriseAnimation) surpriseAnimation.style.display = 'block';
    
    // Animate surprise
    setTimeout(() => {
        if (surpriseAnimation) surpriseAnimation.classList.add('surprise-active');
    }, 100);
    
    // Hide surprise and show result
    setTimeout(() => {
        if (surpriseAnimation) surpriseAnimation.style.display = 'none';
        callback();
    }, 2000);
}

function showLoveResult(letter) {
    const resultModal = document.getElementById('result-modal');
    const resultLetter = document.getElementById('result-letter');
    const letterBox = document.getElementById('letter-box');
    
    if (resultLetter) resultLetter.textContent = letter;
    
    // Add entrance animation to letter box
    setTimeout(() => {
        if (letterBox) letterBox.classList.add('letter-reveal');
        if (resultModal) resultModal.classList.add('show');
    }, 100);
    
    // Add special effects for the letter
    setTimeout(() => {
        if (letterBox) letterBox.classList.add('letter-glow-active');
    }, 500);
}

function resetLoveScan() {
    // Hide result modal
    const resultModal = document.getElementById('result-modal');
    if (resultModal) {
        resultModal.style.display = 'none';
        resultModal.classList.remove('show');
    }
    
    // Reset letter box
    const letterBox = document.getElementById('letter-box');
    if (letterBox) {
        letterBox.classList.remove('letter-reveal', 'letter-glow-active');
    }
    
    // Reset scanner
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.style.boxShadow = '0 0 20px var(--neon-pink)';
    }
    
    // Reset progress
    const progressBar = document.getElementById('scan-progress');
    if (progressBar) {
        progressBar.style.height = '0%';
    }
    
    const progressRing = document.querySelector('#progress-ring circle');
    if (progressRing) {
        progressRing.style.strokeDasharray = '0 628';
    }
    
    // Show instructions again
    const instructions = document.getElementById('instructions');
    if (instructions) {
        instructions.style.display = 'block';
    }
    
    // Reset variables
    isScanning = false;
    scanProgress = 0;
    touchStartTime = null;
    isPressing = false;
}

// Event listeners for continuous press
document.addEventListener('DOMContentLoaded', function() {
    const scanner = document.getElementById('fingerprint-scanner');
    
    if (scanner) {
        // Mouse events
        scanner.addEventListener('mousedown', function(e) {
            e.preventDefault();
            startLoveScan();
        });
        
        scanner.addEventListener('mouseup', function(e) {
            e.preventDefault();
            isPressing = false;
        });
        
        scanner.addEventListener('mouseleave', function(e) {
            e.preventDefault();
            isPressing = false;
        });
        
        // Touch events for mobile
        scanner.addEventListener('touchstart', function(e) {
            e.preventDefault();
            startLoveScan();
        });
        
        scanner.addEventListener('touchend', function(e) {
            e.preventDefault();
            isPressing = false;
        });
        
        scanner.addEventListener('touchcancel', function(e) {
            e.preventDefault();
            isPressing = false;
        });
        
        // Prevent context menu
        scanner.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        });
    }
    
    // Global mouse/touch up events
    document.addEventListener('mouseup', function() {
        if (isScanning) {
            isPressing = false;
        }
    });
    
    document.addEventListener('touchend', function() {
        if (isScanning) {
            isPressing = false;
        }
    });
    
    const loveStyles = `
        <style>
        /* Love-specific styles */
        .love-card {
            border-color: var(--neon-pink) !important;
            animation: borderGlow 3s ease-in-out infinite;
        }
        
        .love-card::before {
            background: linear-gradient(45deg, var(--neon-pink), var(--neon-purple), var(--neon-blue), var(--neon-green)) !important;
        }
        
        .love-icon {
            color: var(--neon-pink) !important;
        }
        
        .love-circle-1 {
            border-color: var(--neon-pink);
            animation-duration: 3s;
            display: none;
        }
        
        .love-circle-2 {
            border-color: var(--neon-purple);
            animation-duration: 4s;
            animation-direction: reverse;
            display: none;
        }
        
        .love-circle-3 {
            border-color: var(--neon-pink);
            animation-duration: 5s;
            transform: translateX(-50%) scale(0.7);
            display: none;
        }
        
        .love-scanner {
            border-color: var(--neon-pink) !important;
        }
        
        .love-scanner i {
            color: var(--neon-pink) !important;
        }
        
        .love-scanner.love-scanning {
            animation: fingerprint-scan 1s ease-in-out infinite;
        }
        
        .love-progress {
            background: linear-gradient(to top, rgba(255, 20, 147, 0.3), transparent) !important;
        }
        
        .love-status-card {
            border-color: var(--neon-pink) !important;
        }
        
        .love-dot {
            background: var(--neon-pink) !important;
        }
        
        .love-status-card span {
            color: var(--neon-pink) !important;
        }
        
        .heart-particles {
            position: fixed;
            width: 300px;
            height: 300px;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            display: none;
            pointer-events: none;
            z-index: 60;
        }
        
        .heart-particle {
            position: absolute;
            color: var(--neon-pink);
            font-size: 1.5rem;
            opacity: 0.7;
        }
        
        .heart-1 { top: 10%; left: 50%; }
        .heart-2 { top: 30%; right: 20%; }
        .heart-3 { bottom: 30%; left: 20%; }
        .heart-4 { bottom: 10%; right: 50%; }
        .heart-5 { top: 50%; left: 10%; }
        .heart-6 { top: 50%; right: 10%; }
        
        @keyframes heart-float {
            0%, 100% {
                transform: translateY(0px) scale(1);
                opacity: 0.7;
            }
            50% {
                transform: translateY(-20px) scale(1.2);
                opacity: 1;
            }
        }
        
        .love-modal {
            background: rgba(0, 0, 0, 0.9) !important;
        }
        
        .love-result-box {
            border-color: var(--neon-pink) !important;
        }
        
        .love-decoration-1 {
            top: -40px;
            left: -40px;
            width: 80px;
            height: 80px;
            border-color: var(--neon-pink);
            animation: rotate 3s linear infinite;
        }
        
        .love-decoration-2 {
            bottom: -40px;
            right: -40px;
            width: 64px;
            height: 64px;
            border-color: var(--neon-purple);
            animation: rotate 4s linear infinite reverse;
        }
        
        .love-decoration-3 {
            top: -20px;
            right: -20px;
            width: 40px;
            height: 40px;
            border-color: var(--neon-blue);
            animation: rotate 2s linear infinite;
        }
        
        .surprise-animation {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            display: none;
            z-index: 10;
        }
        
        .surprise-heart {
            font-size: 4rem;
            color: var(--neon-pink);
            margin-bottom: 1rem;
            animation: surprise-bounce 0.5s ease-in-out infinite alternate;
        }
        
        .surprise-text {
            font-size: 2rem;
            color: var(--gold);
            font-weight: bold;
            animation: neonGlow 1s ease-in-out infinite;
        }
        
        .surprise-active .surprise-heart {
            animation: surprise-bounce 0.3s ease-in-out infinite alternate;
        }
        
        @keyframes surprise-bounce {
            0% {
                transform: scale(1);
            }
            100% {
                transform: scale(1.3);
            }
        }
        
        .love-result-icon {
            color: var(--neon-pink) !important;
        }
        
        .letter-box {
            position: relative;
            width: 150px;
            height: 150px;
            margin: 2rem auto;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid var(--neon-pink);
            border-radius: 20px;
            background: rgba(26, 26, 26, 0.9);
            overflow: hidden;
            transform: scale(0);
            transition: transform 0.5s ease;
        }
        
        .letter-box.letter-reveal {
            transform: scale(1);
        }
        
        .letter-glow {
            position: absolute;
            inset: -5px;
            background: linear-gradient(45deg, var(--neon-pink), var(--neon-purple), var(--neon-blue), var(--neon-pink));
            border-radius: 25px;
            opacity: 0;
            animation: rotate 3s linear infinite;
            transition: opacity 0.5s ease;
        }
        
        .letter-box.letter-glow-active .letter-glow {
            opacity: 0.3;
        }
        
        .neon-border {
            position: absolute;
            inset: 0;
            border: 2px solid transparent;
            border-radius: 20px;
            background: linear-gradient(45deg, var(--neon-pink), var(--neon-purple)) border-box;
            mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
            mask-composite: exclude;
            animation: borderGlow 2s ease-in-out infinite;
        }
        
        .result-letter {
            font-size: 4rem !important;
            color: var(--neon-pink) !important;
            text-shadow: 0 0 20px var(--neon-pink) !important;
            z-index: 2;
            position: relative;
        }
        
        .love-description {
            color: var(--neon-pink) !important;
        }
        
        .love-button {
            background: linear-gradient(45deg, var(--neon-pink) 0%, var(--neon-purple) 100%) !important;
        }
        
        .love-secondary {
            border-color: var(--neon-pink) !important;
            color: var(--neon-pink) !important;
        }
        
        .love-secondary:hover {
            background: var(--neon-pink) !important;
        }
        
        @media (max-width: 768px) {
            .heart-particles {
                width: 250px;
                height: 250px;
            }
            
            .letter-box {
                width: 120px;
                height: 120px;
            }
            
            .result-letter {
                font-size: 3rem !important;
            }
        }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', loveStyles);
    
    // Add enhanced particle effects
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        setInterval(() => {
            const randomX = Math.random() * 40 - 20;
            const randomY = Math.random() * 40 - 20;
            const randomColor = Math.random() < 0.5 ? 'var(--neon-pink)' : 'var(--neon-purple)';
            particle.style.background = randomColor;
            particle.style.boxShadow = `0 0 10px ${randomColor}`;
            particle.style.transform = `translate(${randomX}px, ${randomY}px)`;
            setTimeout(() => {
                particle.style.transform = 'translate(0, 0)';
                particle.style.background = 'var(--neon-green)';
                particle.style.boxShadow = '0 0 10px var(--neon-green)';
            }, 2000);
        }, 5000 + index * 700);
    });
});

