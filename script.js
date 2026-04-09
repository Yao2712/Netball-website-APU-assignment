// DROPDOWN MENU FUNCTIONALITY
const aboutBtn = document.getElementById('aboutBtn');
const aboutDropdown = document.getElementById('aboutDropdown');
 
if (aboutBtn && aboutDropdown) {
    // Click to toggle dropdown
    aboutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        aboutDropdown.classList.toggle('show');
    });
    // Hover to show dropdown
    aboutBtn.parentElement.addEventListener('mouseenter', function() {
        aboutDropdown.classList.add('show');
    });
    aboutBtn.parentElement.addEventListener('mouseleave', function() {
        aboutDropdown.classList.remove('show');
    });
    // Close dropdown when clicking elsewhere
    document.addEventListener('click', function(e) {
        if (!aboutBtn.contains(e.target) && !aboutDropdown.contains(e.target)) {
            aboutDropdown.classList.remove('show');
        }
    });
}