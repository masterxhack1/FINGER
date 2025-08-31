let isScanning = false;
let scanProgress = 0;
let scanInterval;
let touchStartTime = null;
let isPressing = false;
let pressTimer = null;

// Navigation functions
function goHome() {
    window.location.href = 'index.html';
}

// Enhanced scanning functions with continuous press
function startScan() {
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
    
    // Show magic circles
    showMagicCircles();
    
    // Show scanning status
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'block';
    }
    
    // Start scanning animation
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.add('scanning');
    }
    
    // Start progress animation
    scanInterval = setInterval(() => {
        if (!isPressing) {
            // User stopped pressing, show failure message
            stopScanWithFailure();
            return;
        }
        
        scanProgress += 1;
        updateScanProgress();
        
        if (scanProgress >= 100) {
            clearInterval(scanInterval);
            setTimeout(() => {
                completeScan();
            }, 500);
        }
    }, 50); // Faster progress for better UX
}

function stopScanWithFailure() {
    clearInterval(scanInterval);
    isScanning = false;
    isPressing = false;
    
    // Hide scanning elements
    hideMagicCircles();
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'none';
    }
    
    // Remove scanning class
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.remove('scanning');
    }
    
    // Show failure message
    showFailureMessage();
}

function showFailureMessage() {
    const resultModal = document.getElementById('result-modal');
    const resultText = document.getElementById('result-text');
    const resultDescription = document.getElementById('result-description');
    
    if (resultText) resultText.textContent = 'تعذر';
    if (resultText) {
        resultText.style.color = '#FF0000';
        resultText.style.textShadow = '0 0 20px #FF0000';
    }
    if (resultDescription) {
        resultDescription.textContent = 'يجب الضغط المستمر على البصمة حتى اكتمال الفحص';
    }
    
    if (resultModal) {
        resultModal.style.display = 'flex';
        setTimeout(() => {
            resultModal.classList.add('show');
        }, 100);
    }
}

function showMagicCircles() {
    const circles = document.querySelectorAll('.magic-circle');
    circles.forEach((circle, index) => {
        circle.style.display = 'block';
        circle.style.animationDelay = `${index * 0.5}s`;
    });
}

function hideMagicCircles() {
    const circles = document.querySelectorAll('.magic-circle');
    circles.forEach(circle => {
        circle.style.display = 'none';
    });
}

function updateScanProgress() {
    // Update progress bar
    const progressBar = document.getElementById('scan-progress');
    if (progressBar) {
        progressBar.style.height = `${scanProgress}%`;
    }
    
    // Update progress ring
    const progressRing = document.querySelector('#progress-ring circle');
    if (progressRing) {
        const circumference = 628; // 2 * π * r (r = 100)
        const strokeDasharray = `${(scanProgress / 100) * circumference} ${circumference}`;
        progressRing.style.strokeDasharray = strokeDasharray;
    }
    
    // Update progress text
    const progressPercent = document.getElementById('progress-percent');
    if (progressPercent) {
        progressPercent.textContent = scanProgress;
    }
    
    // Add scanning effects
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.style.boxShadow = `0 0 ${20 + scanProgress}px var(--neon-blue), 0 0 ${40 + scanProgress * 2}px var(--neon-pink)`;
    }
}

function completeScan() {
    isScanning = false;
    isPressing = false;
    
    // Hide scanning status
    const scanningStatus = document.getElementById('scanning-status');
    if (scanningStatus) {
        scanningStatus.style.display = 'none';
    }
    
    // Hide magic circles
    hideMagicCircles();
    
    // Remove scanning class
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.classList.remove('scanning');
    }
    
    // Generate random result
    const results = ['صادق', 'كاذب'];
    const randomResult = results[Math.floor(Math.random() * results.length)];
    
    // Show result
    showResult(randomResult);
}

function showResult(result) {
    const resultModal = document.getElementById('result-modal');
    const resultText = document.getElementById('result-text');
    const resultDescription = document.getElementById('result-description');
    
    if (resultText) resultText.textContent = result;
    
    if (result === 'صادق') {
        if (resultText) {
            resultText.style.color = 'var(--neon-green)';
            resultText.style.textShadow = '0 0 20px var(--neon-green)';
        }
        if (resultDescription) {
            resultDescription.textContent = 'تم التحقق من صدق إجابتك بنجاح';
        }
    } else {
        if (resultText) {
            resultText.style.color = '#FF0000';
            resultText.style.textShadow = '0 0 20px #FF0000';
        }
        if (resultDescription) {
            resultDescription.textContent = 'تم اكتشاف عدم صدق الإجابة';
        }
    }
    
    if (resultModal) {
        resultModal.style.display = 'flex';
        setTimeout(() => {
            resultModal.classList.add('show');
        }, 100);
    }
}

function resetScan() {
    // Hide result modal
    const resultModal = document.getElementById('result-modal');
    if (resultModal) {
        resultModal.style.display = 'none';
        resultModal.classList.remove('show');
    }
    
    // Reset scanner
    const scanner = document.getElementById('fingerprint-scanner');
    if (scanner) {
        scanner.style.boxShadow = '0 0 20px var(--neon-blue)';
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
            startScan();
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
            startScan();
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
    
    // Global mouse/touch up events to handle cases where user releases outside the element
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
    
    // Add additional styles
    const additionalStyles = `
        <style>
        .page-header {
            margin-bottom: 2rem;
        }
        
        .instructions {
            margin-bottom: 3rem;
        }
        
        .instruction-card {
            max-width: 500px;
            margin: 0 auto;
        }
        
        .instruction-icon {
            color: var(--neon-blue);
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .instruction-card h2 {
            color: var(--gold);
            font-size: 1.25rem;
            margin-bottom: 1rem;
        }
        
        .instruction-card p {
            color: var(--neon-blue);
            line-height: 1.6;
        }
        
        .magic-circle-1 {
            animation-duration: 3s;
            display: none;
        }
        
        .magic-circle-2 {
            animation-duration: 4s;
            animation-direction: reverse;
            display: none;
        }
        
        .magic-circle-3 {
            animation-duration: 5s;
            transform: translateX(-50%) scale(0.7);
            display: none;
        }
        
        .fingerprint.scanning {
            animation: fingerprint-scan 1s ease-in-out infinite;
        }
        
        .result-modal {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .result-modal.show {
            opacity: 1;
        }
        
        .result-box {
            position: relative;
            max-width: 400px;
            margin: 0 1rem;
        }
        
        .result-decoration {
            position: absolute;
            border: 2px solid;
            border-radius: 50%;
            animation: rotate 3s linear infinite;
        }
        
        .result-decoration-1 {
            top: -40px;
            left: -40px;
            width: 80px;
            height: 80px;
            border-color: var(--neon-pink);
        }
        
        .result-decoration-2 {
            bottom: -40px;
            right: -40px;
            width: 64px;
            height: 64px;
            border-color: var(--neon-blue);
            animation-direction: reverse;
        }
        
        .result-icon {
            color: var(--gold);
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .result-box h2 {
            color: var(--gold);
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
        }
        
        .result-text {
            font-size: 4rem;
            font-weight: bold;
            margin-bottom: 1.5rem;
            animation: neonGlow 1.5s ease-in-out infinite;
        }
        
        .result-description {
            color: var(--neon-blue);
            margin-bottom: 2rem;
            line-height: 1.6;
        }
        
        .result-buttons {
            display: flex;
            gap: 1rem;
            flex-direction: column;
        }
        
        .cyberpunk-button.secondary {
            background: transparent;
            border: 2px solid var(--neon-blue);
            color: var(--neon-blue);
        }
        
        .cyberpunk-button.secondary:hover {
            background: var(--neon-blue);
            color: var(--black);
        }
        
        @media (max-width: 768px) {
            .result-buttons {
                flex-direction: column;
            }
            
            .instruction-card {
                padding: 1rem;
            }
        }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', additionalStyles);
    
    // Add particle effects
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        setInterval(() => {
            const randomX = Math.random() * 30 - 15;
            const randomY = Math.random() * 30 - 15;
            particle.style.transform = `translate(${randomX}px, ${randomY}px)`;
            setTimeout(() => {
                particle.style.transform = 'translate(0, 0)';
            }, 1500);
        }, 4000 + index * 600);
    });
});

