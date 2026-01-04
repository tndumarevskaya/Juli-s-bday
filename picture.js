// Load photos dynamically
function loadPhotos() {
    const photoGrid = document.getElementById('photoGrid');
    const maxPhotos = 50; // Adjust based on how many photos you have
    
    for (let i = 1; i <= maxPhotos; i++) {
        const img = document.createElement('img');
        img.src = `pictures/${i}.png`;
        img.alt = `Memory ${i}`;
        img.className = 'photo-item';
        img.onerror = function() {
            // Hide image if it doesn't exist
            this.style.display = 'none';
        };
        img.onload = function() {
            // Add fade-in animation when image loads
            this.style.opacity = '0';
            this.style.animation = 'fadeInPhoto 0.6s ease-out forwards';
        };
        // Add click handler to show image in modal
        img.onclick = function(e) {
            e.stopPropagation();
            showModal(this.src);
        };
        photoGrid.appendChild(img);
    }
}

// Show modal with enlarged photo
function showModal(imageSrc) {
    const modal = document.getElementById('photoModal');
    const modalPhoto = document.getElementById('modalPhoto');
    modalPhoto.src = imageSrc;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close modal
function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Initialize when page loads
window.addEventListener('DOMContentLoaded', loadPhotos);

