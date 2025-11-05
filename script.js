document.addEventListener('DOMContentLoaded', () => {
    // --- Dynamic Year in Footer ---
    const currentYearSpan = document.getElementById('current-year');
    currentYearSpan.textContent = new Date().getFullYear();

    // --- Image Gallery Modal Functionality ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const closeButton = document.querySelector('.close-button');
    const body = document.body;

    // Function to open the modal
    function openModal(imageSrc, imageAlt) {
        modalImage.src = imageSrc;
        modalImage.alt = imageAlt;
        modalCaption.textContent = imageAlt; // Use alt text as caption

        imageModal.classList.add('active'); // Add 'active' class to show modal
        body.classList.add('no-scroll');    // Prevent background scrolling
        imageModal.setAttribute('aria-hidden', 'false'); // For accessibility
        closeButton.focus(); // Focus the close button for keyboard users
    }

    // Function to close the modal
    function closeModal() {
        imageModal.classList.remove('active'); // Remove 'active' class to hide modal
        body.classList.remove('no-scroll');    // Re-enable background scrolling
        imageModal.setAttribute('aria-hidden', 'true'); // For accessibility
        // Optionally, return focus to the clicked gallery item if needed
    }

    // Add click event listeners to each gallery item
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const fullSrc = item.dataset.fullSrc; // Get the full-size image URL from data-full-src
            const altText = item.querySelector('img').alt; // Get the alt text from the small image

            openModal(fullSrc, altText);
        });
    });

    // Add click event listener to the close button
    closeButton.addEventListener('click', closeModal);

    // Close modal if clicking outside the image (on the overlay)
    imageModal.addEventListener('click', (event) => {
        // Check if the click occurred directly on the modal overlay, not on the image itself
        if (event.target === imageModal) {
            closeModal();
        }
    });

    // Close modal with the Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && imageModal.classList.contains('active')) {
            closeModal();
        }
    });
});