// Find all focusable elements inside a modal

// Track currently active modal

let activeModal = null;

document.addEventListener("modalchange", function (event) {

    activeModal = event.detail.activeModal;

});

function getFocusableElements(modalElement) {

    const selectors = `
        button,
        a[href],
        input,
        select,
        textarea,
        [tabindex]
    `;

    const elements = modalElement.querySelectorAll(selectors);

    return Array.from(elements).filter(function (element) {

        return (
            element.tabIndex >= 0 &&
            !element.closest("[hidden]") &&
element.getAttribute("aria-disabled") !== "true" &&
            !element.matches(":disabled") &&
            !element.closest("[inert]") &&
            element.getClientRects().length > 0 &&
            getComputedStyle(element).visibility === "visible"
        );

    });

}


// Handle keyboard focus trapping

function trapFocus(event) {

    if (event.key !== "Tab" || event.defaultPrevented) {
        return;
    }

    const modalElement = event.currentTarget;

    const focusableElements = getFocusableElements(modalElement);

    if (focusableElements.length === 0) {

        event.preventDefault();

        modalElement.focus();

        return;
    }

    const firstElement = focusableElements[0];

    const lastElement =
        focusableElements[focusableElements.length - 1];

    const currentElement = document.activeElement;


    // Backward navigation

    if (event.shiftKey) {

        if (
            currentElement === firstElement ||
            !focusableElements.includes(currentElement)
        ) {

            event.preventDefault();

            lastElement.focus();

        }

    }

    // Forward navigation

    else {

        if (
            currentElement === lastElement ||
            !focusableElements.includes(currentElement)
        ) {

            event.preventDefault();

            firstElement.focus();

        }

    }

}


// Restore previous focus

// Restore focus with fallback handling

function restoreFocus(previousElement) {
    // Handle removed or disabled buttons
if (
    !previousElement?.isConnected ||
    previousElement.matches(":disabled")
) {
    const container =
        document.querySelector("dialog[open]") ||
        document.querySelector("main") ||
        document.body;

    const elements = getFocusableElements(container);

    if (elements.length > 0) {
        elements[0].focus();
    }

    return;
}

    // Try restoring the original element

    if (
        previousElement?.isConnected &&
        !previousElement.matches(":disabled") &&
        previousElement.getAttribute("aria-disabled") !== "true" &&
        !previousElement.closest("[hidden], [inert]") &&
        previousElement !== document.body
    ) {

        previousElement.focus({
            preventScroll: true
        });

        if (document.activeElement === previousElement) {
            return;
        }

    }


    // Find an alternative focusable element

    const container = activeModal ||
        document.querySelector("main") ||
        document.body;

    const focusableElements =
        getFocusableElements(container);


    // Focus the first available element

    if (focusableElements.length > 0) {

        focusableElements[0].focus({
            preventScroll: true
        });

        return;
    }


    // Handle modal without focusable elements

    if (activeModal) {

        activeModal.focus({
            preventScroll: true
        });

    }

}


// Export focus management functions

export const focusManager = {

    getFocusableElements,
    trapFocus,
    restoreFocus

};