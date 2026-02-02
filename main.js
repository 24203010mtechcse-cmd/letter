document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const promiseCard = document.getElementById('promiseCard');
    const musicBtn = document.getElementById('musicBtn');
    const loveSong = document.getElementById('loveSong');
    const flowerBackground = document.querySelector('.flower-background');
    
    // Countdown elements
    const yearsEl = document.getElementById('years');
    const monthsEl = document.getElementById('months');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    // Target date: August 4, 2027 at 00:00:00
    const targetDate = new Date('August 4, 2027 00:00:00').getTime();
    
    // Open envelope to reveal letter
    envelope.addEventListener('click', function() {
        envelope.style.transform = 'translateY(-1000px)';
        envelope.style.opacity = '0';
        
        setTimeout(() => {
            envelope.classList.add('hidden');
            letter.classList.remove('hidden');
            letter.style.animation = 'fadeIn 1s forwards';
            
            // Create flower animation when letter opens
            createFlowerAnimation();
        }, 800);
    });
    
    // Flip the promise card
    promiseCard.addEventListener('click', function() {
        this.classList.toggle('flipped');
        
        // If card is flipped, start countdown updates
        if (this.classList.contains('flipped')) {
            updateCountdown();
            // Update countdown every second
            const countdownInterval = setInterval(updateCountdown, 1000);
            
            // Store interval ID so we can clear it if needed
            promiseCard.dataset.intervalId = countdownInterval;
            
            // Create extra flowers when promise card opens
            createCardFlowers();
        } else {
            // If card is closed, clear the interval
            if (promiseCard.dataset.intervalId) {
                clearInterval(promiseCard.dataset.intervalId);
            }
        }
    });
    
    // Music button functionality
    let isPlaying = false;
    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            loveSong.pause();
            musicBtn.classList.remove('playing');
            musicBtn.innerHTML = '<i class="fas fa-music"></i> Play Love Song';
        } else {
            loveSong.play().catch(e => {
                console.log("Autoplay prevented. User interaction required.");
                // If autoplay is blocked, show a message
                alert("Please click the button again to play the music.");
            });
            musicBtn.classList.add('playing');
            musicBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
        }
        isPlaying = !isPlaying;
    });
    
    // Update countdown timer for August 4, 2027
    // Update the updateCountdown function in your script.js
function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;
    
    // If countdown has finished
    if (timeLeft < 0) {
        yearsEl.textContent = "0";
        monthsEl.textContent = "0";
        daysEl.textContent = "0";
        hoursEl.textContent = "0";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        
        // If card is flipped and countdown is done, show celebration
        if (promiseCard.classList.contains('flipped')) {
            celebrateReunion();
        }
        return;
    }
    
    // Calculate all time units more accurately
    const totalSeconds = Math.floor(timeLeft / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    
    // Calculate years, months, days, hours, minutes, seconds
    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = totalDays - (years * 365 + months * 30);
    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;
    
    // Update display with proper formatting
    yearsEl.textContent = years;
    monthsEl.textContent = months;
    daysEl.textContent = days;
    hoursEl.textContent = hours;
    
    // Format minutes and seconds with leading zeros
    minutesEl.textContent = minutes < 10 ? "0" + minutes : minutes;
    secondsEl.textContent = seconds < 10 ? "0" + seconds : seconds;
    
    // Update the countdown text dynamically
    updateCountdownText(years, months, days, hours, minutes, seconds);
}

// Update the updateCountdownText function
function updateCountdownText(years, months, days, hours, minutes, seconds) {
    // Create or find countdown text element
    let countdownText = document.querySelector('.countdown-text');
    if (!countdownText) {
        const countdownDiv = document.querySelector('.countdown');
        if (countdownDiv) {
            countdownText = document.createElement('p');
            countdownText.className = 'countdown-text';
            countdownText.style.marginTop = '10px';
            countdownText.style.fontSize = '0.9rem';
            countdownText.style.opacity = '0.8';
            countdownText.style.textAlign = 'center';
            countdownDiv.appendChild(countdownText);
        }
    }
    
    if (countdownText) {
        // When countdown is complete
        if (years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
            countdownText.textContent = "🎉 I'm coming to you today! 🎉";
            countdownText.style.color = '#ffcc00';
            countdownText.style.fontWeight = 'bold';
            countdownText.style.fontSize = '1rem';
            countdownText.style.animation = 'pulse 1.5s infinite';
        } 
        // When it's just seconds away
        else if (years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0) {
            countdownText.textContent = `Only ${seconds} second${seconds !== 1 ? 's' : ''} left!`;
            countdownText.style.color = '#ffcc00';
            countdownText.style.fontWeight = 'bold';
            countdownText.style.animation = 'none';
        } 
        // When it's just minutes away
        else if (years === 0 && months === 0 && days === 0 && hours === 0) {
            countdownText.textContent = `${minutes}m ${seconds}s until we're together!`;
            countdownText.style.color = '#ffcc00';
            countdownText.style.fontWeight = 'bold';
            countdownText.style.animation = 'none';
        } 
        // When it's just hours away
        else if (years === 0 && months === 0 && days === 0) {
            countdownText.textContent = `${hours}h ${minutes}m until I arrive!`;
            countdownText.style.color = '#ffcc00';
            countdownText.style.fontWeight = 'bold';
            countdownText.style.animation = 'none';
        } 
        // Regular countdown message
        else {
            let timeText = [];
            if (years > 0) timeText.push(`${years} year${years !== 1 ? 's' : ''}`);
            if (months > 0) timeText.push(`${months} month${months !== 1 ? 's' : ''}`);
            if (days > 0) timeText.push(`${days} day${days !== 1 ? 's' : ''}`);
            
            if (timeText.length > 0) {
                countdownText.textContent = `Just ${timeText.join(', ')} until we're together in Nagaland`;
            } else {
                countdownText.textContent = `Counting down to August 4, 2027`;
            }
            countdownText.style.color = '#fff';
            countdownText.style.fontSize = '0.9rem';
            countdownText.style.animation = 'none';
        }
    }
}
    
    // Celebration function when countdown reaches zero
    function celebrateReunion() {
        const cardBack = document.querySelector('.card-back');
        if (!cardBack) return;
        
        // Check if celebration message already exists
        if (document.querySelector('.celebration-message')) return;
        
        // Create celebration message
        const celebrationMsg = document.createElement('div');
        celebrationMsg.className = 'celebration-message';
        celebrationMsg.innerHTML = `
            <h2>🎉 I'M HERE! 🎉</h2>
            <p>I've arrived in Nagaland to be with you!</p>
            <p>August 4, 2027 has finally come!</p>
        `;
        celebrationMsg.style.position = 'absolute';
        celebrationMsg.style.top = '50%';
        celebrationMsg.style.left = '50%';
        celebrationMsg.style.transform = 'translate(-50%, -50%)';
        celebrationMsg.style.background = 'rgba(255, 204, 0, 0.95)';
        celebrationMsg.style.color = '#800f2f';
        celebrationMsg.style.padding = '20px';
        celebrationMsg.style.borderRadius = '15px';
        celebrationMsg.style.zIndex = '100';
        celebrationMsg.style.textAlign = 'center';
        celebrationMsg.style.boxShadow = '0 0 30px rgba(255, 204, 0, 0.8)';
        celebrationMsg.style.animation = 'pulse 1.5s infinite';
        
        cardBack.appendChild(celebrationMsg);
        
        // Create fireworks
        createFireworks();
    }
    
    // Create fireworks animation
    function createFireworks() {
        const cardBack = document.querySelector('.card-back');
        if (!cardBack) return;
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.position = 'absolute';
                firework.style.width = '5px';
                firework.style.height = '5px';
                firework.style.background = getRandomColor();
                firework.style.borderRadius = '50%';
                firework.style.left = `${Math.random() * 90 + 5}%`;
                firework.style.top = `${Math.random() * 90 + 5}%`;
                firework.style.zIndex = '50';
                
                cardBack.appendChild(firework);
                
                // Animate firework explosion
                firework.animate([
                    { transform: 'scale(0)', opacity: 1 },
                    { transform: 'scale(10)', opacity: 0 }
                ], {
                    duration: 1000,
                    easing: 'ease-out'
                });
                
                // Remove after animation
                setTimeout(() => {
                    if (firework.parentNode) {
                        firework.remove();
                    }
                }, 1000);
            }, i * 200);
        }
    }
    
    // Helper function for random colors
    function getRandomColor() {
        const colors = ['#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#ff00ff'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Create floating flowers in background
    function createFlowerAnimation() {
       
        // Create 15 flowers
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                flower.className = 'floating-flower';
                flower.textContent = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
                flower.style.left = `${Math.random() * 100}vw`;
                flower.style.fontSize = `${Math.random() * 20 + 15}px`;
                flower.style.opacity = Math.random() * 0.5 + 0.3;
                flower.style.animationDuration = `${Math.random() * 10 + 10}s`;
                flower.style.animationDelay = `${Math.random() * 5}s`;
                
                flowerBackground.appendChild(flower);
                
                // Remove flower after animation completes
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 15000);
            }, i * 200);
        }
    }
    
    // Create flowers when promise card opens
    function createCardFlowers() {
        const cardBack = document.querySelector('.card-back');
        if (!cardBack) return;
        
        const flowerIcons = ['🌹', '🌺', '🌸', '🌼', '🌻', '💐'];
        
        // Create 10 flowers that appear from the card
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                flower.className = 'card-flower-pop';
                flower.textContent = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
                flower.style.position = 'absolute';
                flower.style.fontSize = `${Math.random() * 20 + 15}px`;
                flower.style.left = '50%';
                flower.style.top = '50%';
                flower.style.transform = 'translate(-50%, -50%)';
                flower.style.zIndex = '10';
                flower.style.opacity = '0.8';
                
                cardBack.appendChild(flower);
                
                // Animate flower with more natural movement
                const angle = Math.random() * Math.PI * 2;
                const distance = 80 + Math.random() * 120;
                const targetX = Math.cos(angle) * distance;
                const targetY = Math.sin(angle) * distance;
                
                flower.animate([
                    { transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', opacity: 0 },
                    { transform: 'translate(-50%, -50%) scale(1.2) rotate(0deg)', opacity: 1, offset: 0.2 },
                    { transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(1) rotate(180deg)`, opacity: 0.8, offset: 0.7 },
                    { transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0) rotate(360deg)`, opacity: 0 }
                ], {
                    duration: 2500,
                    easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                });
                
                // Remove flower after animation
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 2500);
            }, i * 200);
        }
    }
    
    // Add some interactive hover effects to memories
    const memoryItems = document.querySelectorAll('.memories li');
    memoryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
            0% { transform: translate(-50%, -50%) scale(1); }
            50% { transform: translate(-50%, -50%) scale(1.05); }
            100% { transform: translate(-50%, -50%) scale(1); }
        }
        
        .floating-flower {
            position: absolute;
            bottom: -50px;
            animation: floatUp linear forwards;
            z-index: 1;
        }
        
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.8;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize countdown immediately when page loads
    updateCountdown();
    
    // Start global countdown timer
    setInterval(updateCountdown, 1000);
});