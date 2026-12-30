// Create a reusable timer

export function createTimer(callback, duration) {

    let timerId = null;

    let startTime = 0;

    let remainingTime = duration;

    let started = false;

    let finished = false;

    const pauseReasons = new Set();


    // Start timer

    function start() {

        if (duration <= 0 || started || finished) {
            return;
        }

        started = true;

        document.addEventListener(
            "visibilitychange",
            handleVisibility
        );

        document.addEventListener("visibilitychange", handleVisibility);
        handleVisibility();

    }


    // Handle browser tab visibility

    function handleVisibility() {

        if (document.hidden) {

            pause("hidden");

        } else {

            resume("hidden");

        }

    }


    // Pause timer

    function pause(reason) {

        if (finished || duration <= 0) {
            return;
        }

        pauseReasons.add(reason);

        if (timerId === null) {
            return;
        }

        clearTimeout(timerId);

        timerId = null;

        const elapsedTime = performance.now() - startTime;

        remainingTime = Math.max(
            0,
            remainingTime - elapsedTime
        );

    }


    // Resume timer

    function resume(reason) {

        pauseReasons.delete(reason);

        if (
            !started ||
            finished ||
            timerId !== null ||
            pauseReasons.size > 0
        ) {
            return;
        }

        startTime = performance.now();

        timerId = setTimeout(function () {

            clear();

            callback();

        }, remainingTime);

    }


    // Clear timer and remove event listeners

    function clear() {

        if (finished) {
            return;
        }

        finished = true;

        clearTimeout(timerId);

        timerId = null;

        pauseReasons.clear();
        document.removeEventListener("visibilitychange", handleVisibility);

        document.removeEventListener(
            "visibilitychange",
            handleVisibility
        );

    }


    // Return timer functionality

    return {

        start,
        pause,
        resume,
        clear

    };

}