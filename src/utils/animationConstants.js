// Animation Constants and Configuration
// Professional, slow, smooth motion design

// Easing Curves
export const EASING = {
    // Entrance animations - smooth and welcoming
    entrance: 'cubic-bezier(0.16, 1, 0.3, 1)', // easeOutExpo

    // Exit animations - quick and clean
    exit: 'cubic-bezier(0.7, 0, 0.84, 0)', // easeInExpo

    // Hover interactions - responsive
    hover: 'cubic-bezier(0.4, 0, 0.2, 1)', // easeInOutCubic

    // Smooth general transitions
    smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // easeOutQuad
}

// Duration Guidelines (in seconds)
export const DURATION = {
    // Micro-interactions
    instant: 0.15,
    fast: 0.2,
    hover: 0.3,

    // Component transitions
    normal: 0.5,
    medium: 0.6,

    // Page transitions
    slow: 0.8,
    slower: 1.0,
    slowest: 1.2,

    // Special effects
    radarSweep: 8,
    preloader: 2,
}

// Stagger Delays
export const STAGGER = {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
    slower: 0.2,
}

// Framer Motion Variants
export const VARIANTS = {
    // Fade in from bottom
    fadeUp: {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -30 },
    },

    // Fade in from top
    fadeDown: {
        initial: { opacity: 0, y: -30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 30 },
    },

    // Simple fade
    fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
    },

    // Scale + fade (for modals, dropdowns)
    scaleIn: {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.9 },
    },

    // Slide from right
    slideRight: {
        initial: { opacity: 0, x: 50 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 50 },
    },

    // Slide from left
    slideLeft: {
        initial: { opacity: 0, x: -50 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -50 },
    },

    // Card hover lift
    cardHover: {
        rest: { y: 0, scale: 1 },
        hover: { y: -4, scale: 1.01 },
    },
}

// GSAP Animation Configs
export const GSAP_CONFIG = {
    // Scroll trigger defaults
    scrollTrigger: {
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
    },

    // Stagger reveal
    staggerReveal: {
        opacity: 0,
        y: 30,
        duration: DURATION.medium,
        ease: 'power3.out',
        stagger: STAGGER.normal,
    },

    // Fade in
    fadeIn: {
        opacity: 0,
        duration: DURATION.normal,
        ease: 'power2.out',
    },
}

// Performance Optimization Flags
export const PERFORMANCE = {
    // Reduce motion for users who prefer it
    respectReducedMotion: true,

    // Use GPU acceleration
    useGPU: true,

    // Lazy load heavy animations
    lazyLoadThreshold: 0.1,
}

// AI Commander Status Messages
export const AI_MESSAGES = [
    'Defense grid active',
    'Systems stable',
    'No threats detected',
    'Perimeter secure',
    'All systems nominal',
    'Monitoring channels',
]

// Typing Animation Config
export const TYPING_CONFIG = {
    speed: 50, // ms per character
    deleteSpeed: 30,
    pauseDuration: 2000, // pause before cycling to next message
}
