document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
    const slideInterval = 2000; // 2 seconds execution rule

    function nextSlide() {
        // Remove active visibility class from current element
        slides[currentSlide].classList.remove("active");
        
        // Loop index back safely using remainder operator
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add active visibility class to incoming target item
        slides[currentSlide].classList.add("active");
    }

    // Set absolute recurrence interval execution loops
    setInterval(nextSlide, slideInterval);
});