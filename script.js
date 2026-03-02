document.addEventListener('DOMContentLoaded', () => {
    // Basic interactions
    const aiBtn = document.querySelector('.ai-assistant-btn');
    
    aiBtn.addEventListener('click', () => {
        aiBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Initializing...';
        setTimeout(() => {
            aiBtn.innerHTML = '<i class="fa-solid fa-check"></i> AI Ready';
            setTimeout(() => {
                aiBtn.innerHTML = '<i class="fa-solid fa-sparkles"></i> AI Assistant';
            }, 2000);
        }, 1500);
    });

    // Animate bars on load
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        const height = bar.style.height;
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.height = height;
        }, 100);
    });
});
