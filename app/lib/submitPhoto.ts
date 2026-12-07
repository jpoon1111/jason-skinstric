import axios from "axios";

export async function submitPhoto(blob: Blob) {

    // Once blob is obtained, convert it to base64 string
            const base64String = await new Promise<string>((resolve, reject )=> {
                const reader = new FileReader(); // creates a new instance of fileReader object. it works similar to a new Promise that runs an async callback function 
                reader.onloadend = () => { //The Finalization Even - It fires always, whether the file was read successfully, it failed with an error, or it was aborted by the user
                    const base64 = (reader.result as string).split(',')[1]; // this takes result which is a data URL (data:image/png;base64,iVBORw0KGg...) and split it at the comma (",")  which then returns an array with ["data:image/png;base64","iVBORw0KGg..."]
                    // then we take the returned array and chain [1] to point to the 2nd element which is the base64 string ["iVBORw0KGg..."] and resolve that string as the result of the FileReader operation which is async call to the reader.readAsDataURL(blob) which is a brwoser API that reads the content of the blob and when it's done it triggers the onloadend event which then executes the callback function to resolve the base64 string. If there is an error during the reading process, it will reject the promise with the error.
                    resolve(base64);
                };
                // If there is an error during the reading process, it will reject the promise with the error.
                reader.onerror = reject; // If there is an error during the reading process, it will reject the promise with the error.
                reader.readAsDataURL(blob); // This is a FileReader method call that converts a blob into a base64 data URL.Takes a blob (binary file data) and converts it to a base64-encoded data URL string.

            });

            // axios POST request to upload the photo to your server or API endpoint
            const apiResponse = await axios.post(
                "/api/skinstric/phaseTwo", // Your API endpoint for handling the photo upload
                { image: base64String},
                {
                    headers: {
                        "Content-Type": "application/json", //Axios usually sets this automatically when using FormData, but you can be explicit
                    },
                }
            );

            return apiResponse.data; // Return the response data from the API call

}


