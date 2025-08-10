const myPromise = new Promise((resolve, reject) => {
    // Simulate an asynchronous operation (e.g., fetching data, a timer)
    const success = true; // Let's say this determines if the operation succeeds

    setTimeout(() => {
        if (success) {
            resolve("Data successfully fetched!"); // Call resolve() on success
        } else {
            reject("Error: Failed to fetch data."); // Call reject() on failure
        }
    }, 6000); // Simulate a 2-second delay
});

myPromise
    .then((data) => {
        // This block runs if the Promise resolves
        console.log("Success:", data);
        return data + " - Processed!"; // You can return a new value, which becomes the resolved value of the next .then()
    })
    .then((processedData) => {
        // This .then() chains from the previous one
        console.log("Further processing:", processedData);
    })
    .catch((error) => {
        // This block runs if any Promise in the chain rejects
        console.error("Error occurred:", error);
    })
    .finally(() => {
        // This block always runs last, regardless of success or failure
        console.log("Promise operation finished.");
    });

console.log("Promise initiated! Waiting for result..."); // This logs immediately because Promise is asynchronous