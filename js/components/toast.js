// Import Timer Utility

import { createTimer } from "../utils/timer.js";
import { liveRegion } from "../utils/liveRegion.js";

// Select Toast Container

const toastContainer = document.getElementById("toastContainer");


// Toast Configuration

const toastTypes = {

    success: {

        title: "Success",

        icon: "✓",

        priority: "polite"

    },

    error: {

        title: "Error",

        icon: "✕",

        priority: "polite"

    },

    warning: {

        title: "Warning",

        icon: "⚠",

        priority: "polite"

    },

    info: {

        title: "Information",

        icon: "ⓘ",

        priority: "polite"

    }

};


// Maximum Visible Toasts

const MAX_TOASTS = 3;


// Store Active Toasts

const activeToasts = new Map();


// Store Waiting Toasts

const toastQueue = [];


// Unique Toast ID Counter

let toastIdCounter = 0;


// Request a New Toast

function showToast(message, type = "info", duration = 5000) {
    // Validate Toast Message

if (typeof message !== "string" || message.trim() === "") {

    console.error("Toast message must be a non-empty string.");

    return;

}

    // Validate notification message

    if (typeof message !== "string" || message.trim() === "") {

        console.warn("A toast needs a non-empty message.");

        return;
    }


    // Validate notification type

    if (
        typeof type !== "string" ||
        !Object.hasOwn(toastTypes, type)
    ) {

        console.error("Invalid toast type:", type);

        return;
    }

    // Validate Toast Duration

if (
    !Number.isInteger(duration) ||
    duration < 0 ||
    duration > 2147483647
) {

    console.error("Invalid toast duration:", duration);

    return;

}


    // Validate notification duration

    const maxDelay = 2_147_483_647;

    if (
        !Number.isFinite(duration) ||
        duration < 0 ||
        duration > maxDelay
    ) {

        console.warn(
            "Invalid toast duration in milliseconds:",
            duration
        );

        return;
    }


    // Generate unique notification ID

// Check for duplicate notifications
const existingToast = [
    ...activeToasts.values(),
    ...toastQueue
].find(function (toastData) {

    return toastData.message === message &&
           toastData.type === type;

});

// Prevent duplicate notification
if (existingToast) {
    return existingToast.id;
}

    const toastId = ++toastIdCounter;


    // Create notification object

    const toastData = {

        id: toastId,
        message,
        type,
        duration

    };


    // Add notification to queue

    toastQueue.push(toastData);


    // Process notification queue

    processQueue();


    return toastId;

}


// Process Toast Queue

function processQueue() {

    while (
        activeToasts.size < MAX_TOASTS &&
        toastQueue.length > 0
    ) {

        const nextToast = toastQueue.shift();

        displayToast(nextToast);

    }

}


// Display Toast Notification

function displayToast(toastData) {

    // Extract toast information

    const { id, message, type, duration } = toastData;

    const config = toastTypes[type];

    const previousFocus = document.activeElement;


    // Create Toast Element

    const toastElement = document.createElement("div");

    toastElement.classList.add("toast", `toast-${type}`);

    toastElement.dataset.toastId = id;


    // Create Toast Icon

    const toastIcon = document.createElement("span");

    toastIcon.classList.add("toast-icon");

    toastIcon.textContent = config.icon;

    toastIcon.setAttribute("aria-hidden", "true");


    // Create Toast Content

    const toastContent = document.createElement("div");

    toastContent.classList.add("toast-content");


    // Create Toast Title

    const toastTitle = document.createElement("strong");

    toastTitle.classList.add("toast-title");

    toastTitle.textContent = config.title;


    // Create Toast Message

    const toastMessage = document.createElement("p");

    toastMessage.classList.add("toast-message");

    toastMessage.textContent = message;


    // Create Close Button

    const closeButton = document.createElement("button");

    closeButton.classList.add("toast-close");

    closeButton.type = "button";

    closeButton.textContent = "×";

    closeButton.setAttribute(
        "aria-label",
        `Dismiss ${config.title} notification`
    );


    // Combine Elements

    toastContent.append(toastTitle, toastMessage);

    toastElement.append(
        toastIcon,
        toastContent,
        closeButton
    );


    // Add Toast to DOM

toastContainer.appendChild(toastElement);


// Announce Notification to Screen Readers

liveRegion.announce(
    `${config.title}. ${message}`,
    config.priority
);


let isDismissing = false;


    // Announce Notification to Screen Readers

liveRegion.announce(

    `${config.title}. ${message}`,

    config.priority

);


    // Create Independent Timer

    const timer = createTimer(dismissToast, duration);


    // Remove Toast from DOM

    function removeToast() {

        const hadFocus = toastElement.contains(
            document.activeElement
        );


        // Remove HTML element

        toastElement.remove();


        // Remove from active notifications

        activeToasts.delete(id);


        // Restore keyboard focus

        if (hadFocus && previousFocus?.isConnected) {

            previousFocus.focus();

        }


        // Display next waiting notification

        processQueue();

    }


    // Dismiss Toast

    function dismissToast() {

        if (isDismissing) {
            return;
        }

        isDismissing = true;


        // Stop Timer

        timer.clear();


        // Add Exit Animation

        toastElement.classList.add("toast-exit");


        // Check Exit Animation

        const hasExitAnimation =
            toastElement.getAnimations().some(function (animation) {

                return animation.animationName === "toastSlideOut";

            });


        // Handle Reduced Motion

        if (!hasExitAnimation) {

            removeToast();

            return;

        }


        // Remove after animation

        function finishExit(event) {

            if (
                event.target === toastElement &&
                event.animationName === "toastSlideOut"
            ) {

                removeToast();

            }

        }


        toastElement.addEventListener(
            "animationend",
            finishExit
        );

        toastElement.addEventListener(
            "animationcancel",
            finishExit
        );

    }


    // Store Active Toast Information

   activeToasts.set(id, {
    id,
    message,
    type,
    element: toastElement,
    timer,
    dismiss: dismissToast
});


    // Manual Close Button

    closeButton.addEventListener("click", dismissToast);
    // Dismiss focused toast using Escape key

toastElement.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        event.preventDefault();

        event.stopPropagation();

        dismissToast();

    }

});


    // Pause on Mouse Enter

    toastElement.addEventListener("mouseenter", function () {

        timer.pause("hover");

    });


    // Resume on Mouse Leave

    toastElement.addEventListener("mouseleave", function () {

        timer.resume("hover");

    });


    // Pause on Keyboard Focus

    toastElement.addEventListener("focusin", function () {

        timer.pause("focus");

    });


    // Resume when Focus Leaves

    toastElement.addEventListener("focusout", function (event) {

        if (!toastElement.contains(event.relatedTarget)) {

            timer.resume("focus");

        }

    });


    // Start Timer

    timer.start();

}


// Dismiss Specific Toast

function dismissToastById(id) {

    const activeToast = activeToasts.get(id);


    // Check visible notifications

    if (activeToast) {

        activeToast.dismiss();

        return;

    }


    // Check waiting notifications

    const index = toastQueue.findIndex(function (toastData) {

        return toastData.id === id;

    });


    if (index !== -1) {

        toastQueue.splice(index, 1);

    }

}


// Dismiss All Toasts

function dismissAllToasts() {

    // Clear waiting queue

    toastQueue.length = 0;


    // Dismiss active notifications

    activeToasts.forEach(function (activeToast) {

        activeToast.dismiss();

    });

}


// Export Toast Component

export const toast = {

    show: showToast,

    success(message, duration) {

        return showToast(message, "success", duration);

    },

    error(message, duration) {

        return showToast(message, "error", duration);

    },

    warning(message, duration) {

        return showToast(message, "warning", duration);

    },

    info(message, duration) {

        return showToast(message, "info", duration);

    },

    dismiss: dismissToastById,

    dismissAll: dismissAllToasts

};