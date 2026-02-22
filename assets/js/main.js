// Navigation setup
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if(btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('shadow-md');
            nav.classList.replace('bg-white/80', 'bg-white/95');
        } else {
            nav.classList.remove('shadow-md');
            nav.classList.replace('bg-white/95', 'bg-white/80');
        }
    });

    // Download image functionality
    setupDownloadButtons();

    // Gallery Filtering
    setupGalleryFilters();
});

function setupDownloadButtons() {
    const downloadButtons = document.querySelectorAll('.download-btn');
    downloadButtons.forEach(btn => {
        // Remove old listeners to avoid duplicates if re-rendered
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const imageUrl = newBtn.getAttribute('data-url');
            const imageName = newBtn.getAttribute('data-name') || 'nature-photo.jpg';
            
            // Show loading state
            const originalHtml = newBtn.innerHTML;
            newBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Downloading...';
            newBtn.classList.add('opacity-80', 'cursor-not-allowed');
            
            // Simulating download/fetch
            fetch(imageUrl)
                .then(response => response.blob())
                .then(blob => {
                    const windowUrl = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.style.display = 'none';
                    a.href = windowUrl;
                    a.download = imageName;
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(windowUrl);
                    
                    // Reset button
                    setTimeout(() => {
                        newBtn.innerHTML = '<i class="fa-solid fa-check"></i> Downloaded';
                        newBtn.classList.replace('bg-brand-500', 'bg-gray-800');
                        newBtn.classList.replace('hover:bg-brand-600', 'hover:bg-gray-900');
                        
                        setTimeout(() => {
                            newBtn.innerHTML = originalHtml;
                            newBtn.classList.replace('bg-gray-800', 'bg-brand-500');
                            newBtn.classList.replace('hover:bg-gray-900', 'hover:bg-brand-600');
                            newBtn.classList.remove('opacity-80', 'cursor-not-allowed');
                        }, 2000);
                    }, 500);
                })
                .catch(() => {
                    // Fallback to open image in new tab
                    window.open(imageUrl, '_blank');
                    newBtn.innerHTML = originalHtml;
                    newBtn.classList.remove('opacity-80', 'cursor-not-allowed');
                });
        });
    });
}

function setupGalleryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.masonry-item');

    if (filterBtns.length === 0 || galleryItems.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.style.display = 'block';
                    // Trigger reflow for animation
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}
