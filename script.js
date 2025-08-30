// Facebook Profile Banner JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all features
    initializeAnimations();
    initializeCounters();
    initializeInteractiveElements();
    initializeTooltips();
    initializeImageUpload();
    initializeThemeToggle();
});

// Animation initialization
function initializeAnimations() {
    // Add fade-in animation to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Counter animation for stats
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-counter');

    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const suffix = counter.textContent.replace(/[\d]/g, '');
        let current = 0;
        const increment = target / 100;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
            }
        };

        // Start counter when element is visible
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counterObserver.observe(counter);
    });
}

// Interactive elements
function initializeInteractiveElements() {
    // Add friend button functionality
    const addFriendBtn = document.querySelector('button');
    if (addFriendBtn && addFriendBtn.textContent.includes('Add Friend')) {
        addFriendBtn.addEventListener('click', function () {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check mr-2"></i>Friend Request Sent';
            this.classList.remove('bg-blue-600', 'hover:bg-blue-700');
            this.classList.add('bg-green-600', 'hover:bg-green-700');

            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('bg-green-600', 'hover:bg-green-700');
                this.classList.add('bg-blue-600', 'hover:bg-blue-700');
            }, 3000);
        });
    }

    // Message button functionality
    const messageBtn = document.querySelectorAll('button')[1];
    if (messageBtn && messageBtn.textContent.includes('Message')) {
        messageBtn.addEventListener('click', function () {
            showNotification('Opening chat...', 'info');
        });
    }

    // Edit cover button functionality
    const editCoverBtn = document.querySelector('button');
    if (editCoverBtn && editCoverBtn.textContent.includes('Edit Cover')) {
        editCoverBtn.addEventListener('click', function () {
            showImageUploadModal('cover');
        });
    }

    // Profile picture click functionality
    const profilePic = document.querySelector('.profile-picture-glow');
    if (profilePic) {
        profilePic.addEventListener('click', function () {
            showImageUploadModal('profile');
        });
    }

    // Video interactions
    initializeVideoInteractions();
}

// Video interaction functionality
function initializeVideoInteractions() {
    // Like button functionality
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const likeCount = this.querySelector('.like-count');
            const icon = this.querySelector('i');
            const currentLikes = parseInt(likeCount.textContent);

            if (this.classList.contains('liked')) {
                // Unlike
                this.classList.remove('liked');
                icon.classList.remove('text-red-500');
                icon.classList.add('text-gray-600');
                likeCount.textContent = currentLikes - 1;
                showNotification('Video unliked', 'info');
            } else {
                // Like
                this.classList.add('liked');
                icon.classList.remove('text-gray-600');
                icon.classList.add('text-red-500');
                likeCount.textContent = currentLikes + 1;
                showNotification('Video liked! ❤️', 'success');

                // Add heart animation
                icon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });

    // Play button functionality
    document.querySelectorAll('.play-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const video = this.closest('.relative').querySelector('video');
            const videoContainer = this.closest('.relative');

            // Pause all other videos first
            document.querySelectorAll('.video-player').forEach(otherVideo => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                    const otherBtn = otherVideo.closest('.relative').querySelector('.play-btn');
                    if (otherBtn) {
                        otherBtn.innerHTML = '<i class="fas fa-play text-lg"></i>';
                    }
                }
            });

            if (video.paused) {
                video.play().then(() => {
                    this.innerHTML = '<i class="fas fa-pause text-lg"></i>';
                    this.style.opacity = '1';
                    showNotification('Video playing', 'info');
                }).catch(error => {
                    console.error('Error playing video:', error);
                    showNotification('Error playing video', 'error');
                });
            } else {
                video.pause();
                this.innerHTML = '<i class="fas fa-play text-lg"></i>';
                showNotification('Video paused', 'info');
            }
        });
    });

    // Video click to play/pause
    document.querySelectorAll('.video-player').forEach(video => {
        video.addEventListener('click', function (e) {
            e.preventDefault();
            const playBtn = this.closest('.relative').querySelector('.play-btn');
            if (playBtn) {
                playBtn.click();
            }
        });
    });

    // Video ended event
    document.querySelectorAll('.video-player').forEach(video => {
        video.addEventListener('ended', function () {
            const playBtn = this.closest('.relative').querySelector('.play-btn');
            if (playBtn) {
                playBtn.innerHTML = '<i class="fas fa-play text-lg"></i>';
            }
        });
    });

    // Comment button functionality
    document.querySelectorAll('.comment-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const commentCount = this.querySelector('span');
            const currentComments = parseInt(commentCount.textContent);
            commentCount.textContent = currentComments + 1;
            showNotification('Comment added! 💬', 'success');
        });
    });

    // Share button functionality
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const shareCount = this.querySelector('span');
            const currentShares = parseInt(shareCount.textContent);
            shareCount.textContent = currentShares + 1;
            showNotification('Video shared! 📤', 'success');
        });
    });

    // Video hover effects
    document.querySelectorAll('video').forEach(video => {
        video.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });

        video.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
        });
    });
}

// Tooltip initialization
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');

    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function () {
            const tooltip = this.getAttribute('data-tooltip');
            showTooltip(this, tooltip);
        });

        element.addEventListener('mouseleave', function () {
            hideTooltip();
        });
    });
}

// Show tooltip
function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        white-space: nowrap;
        z-index: 1000;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    document.body.appendChild(tooltip);

    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';

    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);

    element._tooltip = tooltip;
}

// Hide tooltip
function hideTooltip() {
    const tooltip = document.querySelector('.custom-tooltip');
    if (tooltip) {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            tooltip.remove();
        }, 300);
    }
}

// Image upload functionality
function initializeImageUpload() {
    // Create hidden file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    window.showImageUploadModal = function (type) {
        fileInput.click();

        fileInput.onchange = function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    if (type === 'cover') {
                        updateCoverImage(e.target.result);
                    } else if (type === 'profile') {
                        updateProfileImage(e.target.result);
                    }
                };
                reader.readAsDataURL(file);
            }
        };
    };
}

// Update cover image
function updateCoverImage(imageUrl) {
    const bannerImage = document.querySelector('.banner-image');
    if (bannerImage) {
        bannerImage.style.backgroundImage = `url('${imageUrl}')`;
        showNotification('Cover photo updated successfully!', 'success');
    }
}

// Update profile image
function updateProfileImage(imageUrl) {
    const profileImg = document.querySelector('.profile-picture-glow img');
    if (profileImg) {
        profileImg.src = imageUrl;
        showNotification('Profile picture updated successfully!', 'success');
    }
}

// Theme toggle functionality
function initializeThemeToggle() {
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Create theme toggle button if it doesn't exist
    if (!document.querySelector('.theme-toggle')) {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle fixed top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm z-50';
        themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

        themeToggle.addEventListener('click', toggleTheme);
        document.body.appendChild(themeToggle);
    }
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    showNotification(`Switched to ${newTheme} mode`, 'info');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };

    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Parallax effect for banner
function initializeParallax() {
    const banner = document.querySelector('.banner-parallax');
    if (banner) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            banner.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Initialize parallax on load
window.addEventListener('load', initializeParallax);

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states
function addLoadingState(element) {
    element.classList.add('loading');
    element.innerHTML = '<div class="skeleton"></div>';
}

function removeLoadingState(element, originalContent) {
    element.classList.remove('loading');
    element.innerHTML = originalContent;
}

// Handle form submissions
document.addEventListener('submit', function (e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');

    if (submitBtn) {
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            showNotification('Form submitted successfully!', 'success');
        }, 2000);
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function (e) {
    // Escape key to close modals/tooltips
    if (e.key === 'Escape') {
        hideTooltip();
        // Add more escape key functionality here
    }

    // Enter key for buttons
    if (e.key === 'Enter' && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.click();
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedParallax = debounce(initializeParallax, 10);
window.addEventListener('scroll', debouncedParallax);

// Add CSS class for reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reduced-motion');
}

// Add CSS class for high contrast preference
if (window.matchMedia('(prefers-contrast: high)').matches) {
    document.documentElement.classList.add('high-contrast');
}

// Export functions for global access
window.FacebookBanner = {
    showNotification,
    toggleTheme,
    updateCoverImage,
    updateProfileImage
};
