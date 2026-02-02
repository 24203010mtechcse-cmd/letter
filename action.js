document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements for global countdown
    const globalCountdown = document.getElementById('globalCountdown');
    const globalYearsEl = document.getElementById('globalYears');
    const globalMonthsEl = document.getElementById('globalMonths');
    const globalDaysEl = document.getElementById('globalDays');
    const globalHoursEl = document.getElementById('globalHours');
    const globalMinutesEl = document.getElementById('globalMinutes');
    const globalSecondsEl = document.getElementById('globalSeconds');
    const countdownMessage = document.getElementById('countdownMessage');
    const progressFill = document.getElementById('progressFill');
    
    // Target date: August 4, 2027 at 00:00:00
    const targetDate = new Date('August 4, 2027 00:00:00').getTime();
    
    // Start date: Today
    const startDate = new Date().getTime();
    const totalTime = targetDate - startDate;
    
    // Start the global countdown immediately
    updateGlobalCountdown();
    setInterval(updateGlobalCountdown, 1000);
    
    // Your existing code for envelope, letter, etc...
    // ... [Keep all your existing envelope, letter, card code here] ...
    
    // Global Countdown Function
    function updateGlobalCountdown() {
        const now = new Date().getTime();
        const timeLeft = targetDate - now;
        
        // Calculate progress percentage
        const progress = Math.max(0, Math.min(100, ((totalTime - timeLeft) / totalTime) * 100));
        progressFill.style.width = progress + '%';
        
        // If countdown has finished
        if (timeLeft < 0) {
            updateCountdownDisplay(0, 0, 0, 0, 0, 0);
            countdownMessage.innerHTML = "🎉 <strong>I'M IN NAGALAND WITH YOU!</strong> 🎉";
            countdownMessage.style.color = '#ffcc00';
            countdownMessage.style.fontWeight = 'bold';
            countdownMessage.style.fontSize = '1.3rem';
            progressFill.style.width = '100%';
            celebrateCountdownCompletion();
            return;
        }
        
        // Calculate all time units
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
        
        // Update display
        updateCountdownDisplay(years, months, days, hours, minutes, seconds);
        updateCountdownMessage(years, months, days, hours, minutes, seconds);
    }
    
    function updateCountdownDisplay(years, months, days, hours, minutes, seconds) {
        globalYearsEl.textContent = years;
        globalMonthsEl.textContent = months;
        globalDaysEl.textContent = days;
        globalHoursEl.textContent = hours;
        globalMinutesEl.textContent = minutes < 10 ? "0" + minutes : minutes;
        globalSecondsEl.textContent = seconds < 10 ? "0" + seconds : seconds;
        
        // Add pulsing animation to seconds when less than 30 seconds
        if (years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0 && seconds < 30) {
            globalSecondsEl.style.animation = 'pulse 1s infinite';
        } else {
            globalSecondsEl.style.animation = 'none';
        }
    }
    
    function updateCountdownMessage(years, months, days, hours, minutes, seconds) {
        // When countdown is complete
        if (years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
            countdownMessage.innerHTML = "🎉 <strong>I'M IN NAGALAND WITH YOU!</strong> 🎉";
            countdownMessage.style.color = '#ffcc00';
            countdownMessage.style.fontWeight = 'bold';
        }
        // When it's just seconds away
        else if (years === 0 && months === 0 && days === 0 && hours === 0 && minutes === 0) {
            countdownMessage.textContent = `Only ${seconds} second${seconds !== 1 ? 's' : ''} until I'm with you!`;
            countdownMessage.style.color = '#ffcc00';
            countdownMessage.style.fontWeight = 'bold';
        }
        // When it's just minutes away
        else if (years === 0 && months === 0 && days === 0 && hours === 0) {
            countdownMessage.textContent = `${minutes}m ${seconds}s until our Nagaland reunion!`;
            countdownMessage.style.color = '#ffcc00';
            countdownMessage.style.fontWeight = 'bold';
        }
        // When it's just hours away
        else if (years === 0 && months === 0 && days === 0) {
            countdownMessage.textContent = `${hours}h ${minutes}m until I arrive in Nagaland!`;
            countdownMessage.style.color = '#ffcc00';
            countdownMessage.style.fontWeight = 'bold';
        }
        // When it's just days away
        else if (years === 0 && months === 0) {
            countdownMessage.textContent = `${days} day${days !== 1 ? 's' : ''}, ${hours}h until August 4, 2027!`;
            countdownMessage.style.color = '#fff';
        }
        // When it's just months away
        else if (years === 0) {
            countdownMessage.textContent = `${months} month${months !== 1 ? 's' : ''}, ${days} day${days !== 1 ? 's' : ''} until our special day`;
            countdownMessage.style.color = '#fff';
        }
        // Regular countdown message
        else {
            countdownMessage.textContent = `${years} year${years !== 1 ? 's' : ''}, ${months} month${months !== 1 ? 's' : ''} until I come to Nagaland`;
            countdownMessage.style.color = '#fff';
        }
    }
    
    function celebrateCountdownCompletion() {
        // Create celebration effects
        createCountdownFireworks();
        
        // Update the countdown title
        const countdownTitle = document.querySelector('.countdown-title h3');
        if (countdownTitle) {
            countdownTitle.innerHTML = '<i class="fas fa-heart"></i> REUNITED IN NAGALAND! <i class="fas fa-heart"></i>';
            countdownTitle.style.color = '#ffcc00';
            countdownTitle.style.animation = 'pulse 2s infinite';
        }
        
        // Make all time units gold
        const timeUnits = document.querySelectorAll('.time-unit span');
        timeUnits.forEach(unit => {
            unit.style.color = '#ffcc00';
            unit.style.animation = 'pulse 1.5s infinite';
        });
    }
    
    function createCountdownFireworks() {
        // Create fireworks in the countdown area
        const countdownContainer = document.querySelector('.global-countdown');
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.className = 'celebration-firework';
                firework.style.position = 'absolute';
                firework.style.width = '6px';
                firework.style.height = '6px';
                firework.style.background = getRandomColor();
                firework.style.borderRadius = '50%';
                firework.style.left = `${Math.random() * 90 + 5}%`;
                firework.style.top = `${Math.random() * 90 + 5}%`;
                firework.style.zIndex = '1001';
                
                countdownContainer.appendChild(firework);
                
                // Animate firework explosion
                firework.animate([
                    { transform: 'scale(0)', opacity: 1 },
                    { transform: 'scale(15)', opacity: 0 }
                ], {
                    duration: 1500,
                    easing: 'ease-out'
                });
                
                // Remove after animation
                setTimeout(() => {
                    if (firework.parentNode) {
                        firework.remove();
                    }
                }, 1500);
            }, i * 100);
        }
    }
    
    // Helper function for random colors (reuse your existing one)
    function getRandomColor() {
        const colors = ['#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#ff00ff'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Add CSS for pulse animation if not already added
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // Your existing functions for envelope, card, etc...
    // ... [Keep all your existing functions here] ...
});