// Scroll-triggered animation system using IntersectionObserver
class ScrollAnimationManager {
  constructor() {
    this.animatedSection = document.getElementById('animated-section');
    this.animateElements = document.querySelectorAll('.animate-element');
    this.isAnimating = false;
    
    // Initialize the intersection observer
    this.initIntersectionObserver();
  }

  initIntersectionObserver() {
    // Configure the intersection observer options
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px 0px -10% 0px', // Trigger when 10% of element is visible from bottom
      threshold: 0.1 // Trigger when at least 10% of the element is visible
    };

    // Create the intersection observer
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Element is entering the viewport - trigger animation
          this.triggerAnimations();
        } else {
          // Element is leaving the viewport - reset for next time
          this.resetAnimations();
        }
      });
    }, observerOptions);

    // Start observing the animated section
    if (this.animatedSection) {
      this.observer.observe(this.animatedSection);
    }
  }

  triggerAnimations() {
    if (this.isAnimating) return;
    
    this.isAnimating = true;
    console.log('🎬 Triggering animations...');

    // Add animation classes to trigger the animations
    this.animateElements.forEach((element, index) => {
      // Small delay to ensure smooth staggered animation
      setTimeout(() => {
        element.classList.add('animate-in');
      }, index * 100); // 100ms delay between each element
    });

    // Reset the animation flag after all animations complete
    // The longest animation delay is 0.9s (card-bank) + 0.8s animation duration
    setTimeout(() => {
      this.isAnimating = false;
      console.log('✅ Animations complete');
    }, 1700); // 1.7 seconds to ensure all animations finish
  }

  resetAnimations() {
    console.log('🔄 Resetting animations...');
    
    // Remove animation classes and reset elements to initial state
    this.animateElements.forEach(element => {
      element.classList.remove('animate-in');
      // Force a reflow to ensure the class removal takes effect immediately
      element.offsetHeight;
    });

    // Reset the animation flag
    this.isAnimating = false;
    console.log('🎯 Ready for next animation cycle');
  }

  // Method to manually trigger animations (optional)
  manualTrigger() {
    this.resetAnimations();
    setTimeout(() => {
      this.triggerAnimations();
    }, 50); // Small delay to ensure reset completes
  }

  // Method to destroy the observer (cleanup)
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
      console.log('🗑️ ScrollAnimationManager destroyed');
    }
  }
}

// Initialize the animation manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Initializing ScrollAnimationManager...');
  
  // Create the animation manager instance
  window.scrollAnimationManager = new ScrollAnimationManager();
  
  // Optional: Add keyboard shortcut for manual trigger (for testing)
  document.addEventListener('keydown', (e) => {
    // Press 'R' key to manually trigger animations
    if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
      console.log('🎯 Manual animation trigger activated');
      window.scrollAnimationManager.manualTrigger();
    }
  });
  
  console.log('✨ ScrollAnimationManager ready! Scroll to see animations.');
  console.log('💡 Tip: Press "R" key to manually trigger animations');
});

// Optional: Handle page visibility changes to reset animations when tab becomes visible
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && window.scrollAnimationManager) {
    // Reset animations when page becomes visible again
    window.scrollAnimationManager.resetAnimations();
  }
});

// Optional: Handle window resize to recalculate intersection observer
window.addEventListener('resize', () => {
  if (window.scrollAnimationManager) {
    // Debounce resize events
    clearTimeout(window.resizeTimeout);
    window.resizeTimeout = setTimeout(() => {
      console.log('📐 Window resized - reinitializing observer');
      window.scrollAnimationManager.destroy();
      window.scrollAnimationManager = new ScrollAnimationManager();
    }, 250);
  }
});