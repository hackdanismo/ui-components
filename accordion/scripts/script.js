/*
 * Accordion configuration.
 * true  = Allow multiple items to be open.
 * false = Allow only one item to be open at a time.
 */
const allowMultiple = false;

/*
 * Find every element that matches the specified CSS selector.
 * Returns a NodeList containing all of the accordion containers.
 */
const accordions = document.querySelectorAll(".accordion");

/*
 * Find every element that matches the specified CSS selector.
 * Returns a NodeList containing all of the accordion buttons.
 */
const headers = document.querySelectorAll(".accordion-header");

// Track whether an accordion item has already been opened by default.
let hasOpenItem = false;

/*
 * Update the state of an accordion item.
 * Handles the active class, icon and accessibility attributes.
 */
function setAccordionState(header, isActive) {

    // Access the HTML element that contains the button.
    const item = header.parentElement;

    // Access the element containing the icon.
    const icon = header.querySelector(".icon");

    // Access the accordion content.
    const content = item.querySelector(".accordion-content");

    // Add or remove the active class based on the supplied state.
    item.classList.toggle("active", isActive);

    // Toggle the icon between open and closed state.
    icon.textContent = isActive ? "-" : "+";

    // Update the accessibility attribute.
    header.setAttribute("aria-expanded", isActive);

    // Prevent interaction with collapsed content.
    content.inert = !isActive;

}

// Loop through each header in the accordion.
headers.forEach(header => {

    // Access the HTML element that contains the button.
    const item = header.parentElement;

    // Check whether the accordion item should be open by default.
    const openByDefault = item.dataset.open === "true";

    /*
     * Determine whether the accordion item can open by default.
     * Respect the allowMultiple configuration.
     */
    const isActive = openByDefault && (allowMultiple || !hasOpenItem);

    // Initialise the accordion item's state.
    setAccordionState(header, isActive);

    // Record whether an accordion item has been opened by default.
    if (isActive) {
        hasOpenItem = true;
    }

    // Add a click event listener to each accordion header.
    header.addEventListener("click", () => {

        // Determine the new state of the clicked accordion item.
        const isActive = !item.classList.contains("active");

        // Close all other items if multiple open items are not allowed.
        if (!allowMultiple) {

            headers.forEach(otherHeader => {

                // Ignore the header that was clicked.
                if (otherHeader !== header) {

                    // Close the other accordion item.
                    setAccordionState(otherHeader, false);

                }

            });

        }

        // Update the state of the clicked accordion item.
        setAccordionState(header, isActive);

    });

});

/*
 * Enable transitions after the browser has rendered
 * the initial accordion states.
 */
requestAnimationFrame(() => {

    requestAnimationFrame(() => {

        accordions.forEach(accordion => {

            accordion.classList.add("is-initialised");

        });

    });

});