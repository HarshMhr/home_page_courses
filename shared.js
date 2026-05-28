// Shared logic for navigation and minor interactions
document.addEventListener('DOMContentLoaded', () => {
    console.log('Premium Course Platform Loaded');
    
    // Smooth transitions for links if needed
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        if (link.host === window.location.host) {
            link.addEventListener('click', (e) => {
                // Potential for page transition animations here
            });
        }
    });
});
