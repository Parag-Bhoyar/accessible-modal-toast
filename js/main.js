// Import Modal Component

import { modal } from "./components/modal.js";
import { toast } from "./components/toast.js";

// Select HTML Elements

const openModalBtn = document.getElementById("openModalBtn");

const closeModalBtn = document.getElementById("closeModalBtn");

const cancelBtn = document.getElementById("cancelBtn");

const confirmBtn = document.getElementById("confirmBtn");


// Open Modal

openModalBtn.addEventListener("click", function () {

    modal.open("basicModal");

});


// Close Modal

closeModalBtn.addEventListener("click", function () {

    modal.close("basicModal");

});


// Cancel Button

cancelBtn.addEventListener("click", function () {

    modal.close("basicModal");

});


// Confirm Button

confirmBtn.addEventListener("click", function () {

    console.log("Action confirmed successfully");

    modal.close("basicModal");

});
// Nested Modal Elements

const nestedModalBtn =
    document.getElementById("nestedModalBtn");

const closeParentBtn =
    document.getElementById("closeParentBtn");

const parentCancelBtn =
    document.getElementById("parentCancelBtn");

const openChildBtn =
    document.getElementById("openChildBtn");


// Open Parent Modal

nestedModalBtn.addEventListener("click", function () {

    modal.open("parentModal");

});


// Close Parent Modal

closeParentBtn.addEventListener("click", function () {

    modal.close("parentModal");

});


// Cancel Parent Modal

parentCancelBtn.addEventListener("click", function () {

    modal.close("parentModal");

});


// Open Child Modal

openChildBtn.addEventListener("click", function () {

    modal.open("basicModal");

});

// Select Toast Buttons

const successBtn = document.getElementById("successBtn");

const errorBtn = document.getElementById("errorBtn");

const warningBtn = document.getElementById("warningBtn");

const infoBtn = document.getElementById("infoBtn");


// Success Notification

successBtn.addEventListener("click", function () {

    toast.success("Data saved successfully!");

});


// Error Notification

errorBtn.addEventListener("click", function () {

    toast.error("Something went wrong!");

});


// Warning Notification

warningBtn.addEventListener("click", function () {

    toast.warning("Your session will expire soon!");

});


// Information Notification

infoBtn.addEventListener("click", function () {

    toast.info("A new update is available!");

});