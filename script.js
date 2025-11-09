// 1. Get references to the DOM elements.
const copyButton = document.getElementById('copy-button');
const textToCopy = document.getElementById('text-to-copy');

// 2. Add a click event listener to the button.
copyButton.addEventListener('click', () => {
    // Get the text content from the span element.
    const text = textToCopy.innerText;

    // Use the modern Navigator Clipboard API to write the text.
    // This is an asynchronous function that returns a Promise.
    navigator.clipboard.writeText(text)
        .then(() => {
            // --- Success feedback ---

            // Add the 'copied' class to the button for styling.
            copyButton.classList.add('copied');

            // Disable the button to prevent spamming.
            copyButton.disabled = true;

            // After 2 seconds, remove the feedback and re-enable the button.
            setTimeout(() => {
                copyButton.classList.remove('copied');
                copyButton.disabled = false;
            }, 2000); // 2000 milliseconds = 2 seconds
        })
        .catch(err => {
            // --- Error handling ---
            console.error('Failed to copy text: ', err);
            // Optionally, you could show an error tooltip here.
        });
});