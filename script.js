//Back to Top Button
//Data Types:
const CONFIG = {
    scrollThreshold: 300,              // number
    buttonId: 'back-to-top',           // string
    visibleDisplay: 'flex',            // string
    hiddenDisplay: 'none',             // string
    smoothBehavior: 'smooth',          // string
    debugMode: true                    // boolean
};
document.addEventListener('DOMContentLoaded', () => {
    //Error Handling
    try {
        const backToTopBtn = document.getElementById(CONFIG.buttonId);
        //Condition:
        if (!backToTopBtn) {
            throw new Error(`Button with ID "${CONFIG.buttonId}" not found in the DOM`);
        }
        //Object to store the status of button
        const buttonState = {
            isVisible: false,
            lastScrollY: 0,
            get shouldBeVisible() {
                return window.scrollY > CONFIG.scrollThreshold;
            }
        };
        //In-built function: addEventListener + custom function
        const debounce = (fn, delay) => {
            let timer;
            return (...args) => {
                clearTimeout(timer);
                timer = setTimeout(() => fn(...args), delay);
            };
        };
        const handleScroll = debounce(() => {
            const shouldShow = buttonState.shouldBeVisible;
            //Condition
            if (shouldShow !== buttonState.isVisible) {
                buttonState.isVisible = shouldShow;

                // short condition
                backToTopBtn.style.display = shouldShow 
                    ? CONFIG.visibleDisplay 
                    : CONFIG.hiddenDisplay;

                // in-built console method
                if (CONFIG.debugMode) {
                    console.log(`ScrollY: ${window.scrollY} → Button visible: ${shouldShow}`);
                }
            }
        }, 100); //scroll speed = 0.1 second
        window.addEventListener('scroll', handleScroll);
        // 8. Click handler with error handling
        backToTopBtn.addEventListener('click', () => {
            try {
                window.scrollTo({
                    top: 0,
                    behavior: CONFIG.smoothBehavior
                });
            } catch (err) {
                console.error('Scroll failed:', err);
                // fallback : jump to top
                window.scrollTo(0, 0);
            }
        });
        handleScroll();
    } catch (error) {
        //Error handling
        console.error('BackToTop initialization failed:', error.message);
        const errorMsg = document.createElement('div');
        errorMsg.style.cssText = 'position:fixed; top:20px; left:50%; transform:translateX(-50%); background:#ff4444; color:white; padding:12px 20px; border-radius:8px; z-index:10000;';
        errorMsg.textContent = 'Error to load backbutton please reload the page';
        document.body.appendChild(errorMsg);
        //message will dispear after 5 seconds 
        setTimeout(() => errorMsg.remove(), 5000);
    }
});