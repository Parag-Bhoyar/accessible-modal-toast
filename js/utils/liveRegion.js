// Select Live Regions

const politeRegion = document.getElementById(
    "politeLiveRegion"
);

const assertiveRegion = document.getElementById(
    "assertiveLiveRegion"
);


// Create an announcement manager

function createAnnouncer(region) {

    const announcementQueue = [];

    let isAnnouncing = false;


    // Process pending announcements

    function processAnnouncements() {

        if (announcementQueue.length === 0) {

            isAnnouncing = false;

            return;
        }


        isAnnouncing = true;


        // Get the next announcement

        const message = announcementQueue.shift();


        // Clear the previous message

        region.textContent = "";


        // Insert the new message

        setTimeout(function () {

            region.textContent = message;


            // Process the next waiting message

            setTimeout(processAnnouncements, 1000);

        }, 100);

    }


    // Add a new announcement

    function announce(message) {

        announcementQueue.push(message);


        if (!isAnnouncing) {

            processAnnouncements();

        }

    }


    return announce;

}


// Create separate announcement managers

const announcePolite = createAnnouncer(politeRegion);

const announceAssertive = createAnnouncer(assertiveRegion);


// Main announcement function

function announce(message, priority = "polite") {

    if (!message) {
        return;
    }


    if (priority === "assertive") {

        announceAssertive(message);

    } else {

        announcePolite(message);

    }

}


// Export Live Region Utility

export const liveRegion = {

    announce

};