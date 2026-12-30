// Import utility functions

import { focusManager } from "../utils/focusManager.js";

import { scrollLock } from "../utils/scrollLock.js";


// Stack to store active modals

const modalStack = [];


// Get the topmost modal

function getTopModal() {

    return modalStack[modalStack.length - 1];

}


// Check whether pointer is outside modal

function isOutsideModal(event, modalElement) {

    const rect = modalElement.getBoundingClientRect();

    return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    );

}


// Open Modal

function openModal(modalId, closeOnOutsideClick = true) {

    const modalElement = document.getElementById(modalId);

    if (!(modalElement instanceof HTMLDialogElement)) {

        console.error("Dialog not found:", modalId);

        return;
    }

    if (modalElement.open) {
        return;
    }


    // Store previous focus

    const previousElement = document.activeElement;


    // Create modal information object

    const modalData = {

        element: modalElement,

        previousFocus: previousElement

    };


    // Open modal

    modalElement.showModal();


    // Add modal to stack

    modalStack.push(modalData);


    // Lock scroll only for the first modal

    if (modalStack.length === 1) {

        scrollLock.lock();

    }


    // Enable focus trapping

    modalElement.addEventListener(
        "keydown",
        focusManager.trapFocus
    );


    // Outside click handling

    let startedOutside = false;

    function handlePointerDown(event) {

        startedOutside =
            event.target === modalElement &&
            isOutsideModal(event, modalElement);

    }


    function handleOutsideClick(event) {

        if (
            startedOutside &&
            event.target === modalElement &&
            isOutsideModal(event, modalElement)
        ) {

            closeModal(modalId);

        }

        startedOutside = false;

    }


    if (closeOnOutsideClick) {

        modalElement.addEventListener(
            "pointerdown",
            handlePointerDown
        );

        modalElement.addEventListener(
            "click",
            handleOutsideClick
        );

    }


    // Cleanup when modal closes

    function handleClose() {

        // Ignore a delayed close event after reopening

        if (modalElement.open) {
            return;
        }

        modalElement.removeEventListener(
            "keydown",
            focusManager.trapFocus
        );

        modalElement.removeEventListener(
            "pointerdown",
            handlePointerDown
        );

        modalElement.removeEventListener(
            "click",
            handleOutsideClick
        );

        modalElement.removeEventListener(
            "close",
            handleClose
        );


        // Remove the closed modal from the stack

        const isTopModal = getTopModal() === modalData;

        if (isTopModal) {

            modalStack.pop();

        } else {

            const index = modalStack.indexOf(modalData);

            if (index !== -1) {
                modalStack.splice(index, 1);
            }

        }


        // Unlock scrolling when all modals are closed

        if (modalStack.length === 0) {

            scrollLock.unlock();

        }


        // Restore focus after closing the active modal

        if (isTopModal) {

            focusManager.restoreFocus(
                modalData.previousFocus
            );

        }

        console.log("Active modals:", modalStack.length);

    }


    modalData.cleanup = handleClose;

    modalElement.addEventListener("close", handleClose);


    console.log("Active modals:", modalStack.length);

}


// Close a specific modal

function closeModal(modalId) {

    const topModal = getTopModal();

    if (!topModal) {
        return;
    }

    // Allow only the topmost modal to close

    if (topModal.element.id !== modalId) {

        console.warn("Close the active modal first");

        return;
    }

    topModal.element.close();

    topModal.cleanup();

}


// Close the topmost modal

function closeTopModal() {

    const topModal = getTopModal();

    if (topModal) {

        closeModal(topModal.element.id);

    }

}


// Close all active modals

function closeAllModals() {

    while (modalStack.length > 0) {

        closeTopModal();

    }

}


// Check whether a modal is open

function isModalOpen(modalId) {

    const modalElement = document.getElementById(modalId);

    return modalElement?.open ?? false;

}


// Export modal functionality

export const modal = {

    open: openModal,

    close: closeModal,

    closeTop: closeTopModal,

    closeAll: closeAllModals,

    isOpen: isModalOpen

};