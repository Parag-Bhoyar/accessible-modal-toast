// Store the original scroll position and styles

let scrollPosition = 0;
let originalOverflow = "";
let originalScrollbarGutter = "";
let isLocked = false;


// Lock background scrolling

function lockScroll() {

    if (isLocked) {
        return;
    }

    const root = document.documentElement;

    scrollPosition = window.scrollY;

    originalOverflow = root.style.overflow;

    originalScrollbarGutter = root.style.scrollbarGutter;

    root.style.scrollbarGutter = "stable";

    root.style.overflow = "hidden";

    isLocked = true;

}


// Unlock background scrolling

function unlockScroll() {

    if (!isLocked) {
        return;
    }

    const root = document.documentElement;

    root.style.overflow = originalOverflow;

    root.style.scrollbarGutter = originalScrollbarGutter;

    window.scrollTo({
        top: scrollPosition,
        behavior: "instant"
    });

    isLocked = false;

}


// Export scroll locking functionality

export const scrollLock = {

    lock: lockScroll,
    unlock: unlockScroll

};