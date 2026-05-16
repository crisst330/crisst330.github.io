// The purpose of this JavaScript code is to manipulate the content of the HTML document by 
// selecting an element and 'updating' its 'text content'. 
// In this case, it selects the <h1> tag and changes its text to "Welcome to my web page!!". 
// It was previously "Welcome to my web page!" in the HTML file, but this JavaScript code 
// updates it to have two exclamation marks instead of one.

// This allows for dynamic updates to the webpage without needing to reload it, enhancing user 
// experience and interactivity.

// Grabbed a 'reference' to the <h1> tag in a variable called myHeading (container that holds the reference to the <h1> tag in the HTML document)
const myHeading = document.querySelector("h1");

// Updates the text content of the <h1> tag to "Welcome to my web page!!"
myHeading.textContent = "Welcome to my web page!!";

// This 'image changer' code selects the first <img> element in the document and assigns it to the variable 'myImage'.
const myImage = document.querySelector("img");

// Click Event Handler Function: This 'image changer' code adds an event listener to the myImage element that listens for a "click" event. 
// When the image is clicked, it executes the provided function that switches the image source.
myImage.addEventListener("click", () => {
   const mySrc = myImage.getAttribute("src");
   if (mySrc === "images/new-york-cityscape.jpg") {
        myImage.setAttribute("src", "images/new-york-empire-state-building.jpg");
   } else {
        myImage.setAttribute("src", "images/new-york-cityscape.jpg");
   }
});

// << This code is responsible for handling user interactions and personalizing the welcome message on the webpage. >>
// \/ Feel free to uncomment it out to test later! \/

// References to the new button and the heading, storing each inside variables
let myButton = document.querySelector("button");
let myHeading2 = document.querySelector("h1");

// Function that sets the personalized greeting
function setUserName() {
    // Prompts the user to enter their name and stores it in the browser's local storage under the key "name".
    const myName = prompt("Please enter your name.");
    // To avoid null or empty string values being stored in local storage, 
    // the function checks if the user has entered a name. 
    // If not, it calls itself recursively until a valid name is entered.
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        // Updates the text content of the heading to include a personalized welcome message using the name entered by the user.
        myHeading2.textContent = `This welcome message is really cool! Welcome, ${myName}!`;
    }
    
}

// Initilization code for when it runs for the fist time: when the page 
// first loads to start the program off.
// This code checks if there is a name stored in the browser's local storage under the key "name".
if (!localStorage.getItem("name")) {
    setUserName();
} else {
    // If a name is already stored in local storage, it retrieves that name and updates the heading with a personalized welcome message using the stored name.
    const storedName = localStorage.getItem("name");
    myHeading2.textContent = `Neat Trick! Welcome back, ${storedName}!`;
}

// This code adds a click event listener to the button element. When the button is clicked, 
// it calls the setUserName function, allowing the user to change their name and update the 
// welcome message accordingly.
myButton.addEventListener("click", () => {
    setUserName();
});