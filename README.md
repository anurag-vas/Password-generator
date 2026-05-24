🔐 Random Password Generator

A simple and secure Random Password Generator built using HTML, CSS, and JavaScript.
This project generates strong passwords using a combination of:

Uppercase letters
Lowercase letters
Numbers
Special symbols
🚀 Features
Generate strong random passwords
Includes uppercase, lowercase, numbers, and symbols
One-click password generation
Copy password to clipboard
Simple and responsive UI
🛠️ Technologies Used
HTML
CSS
JavaScript
📂 Project Structure
random-password-generator/
│
├── index.html
├── style.css
└── script.js
▶️ How to Run
Download or clone the project
Open the project folder
Run index.html in your browser
💡 How It Works
All characters are stored in a string
Math.random() generates random indexes
Characters are selected randomly from the string
Password is built using a loop

Example:

let randomIndex = Math.floor(Math.random() * chars.length);
password += chars[randomIndex];
Explanation
Math.random() → Generates random decimal number
chars.length → Total number of available characters
Math.floor() → Converts decimal into whole number
chars[randomIndex] → Picks random character
password += → Adds character to final password
📚 Concepts Learned

This project helps beginners understand:

JavaScript Strings
Loops (for)
Random number generation
DOM Manipulation
Functions
Event Listeners
✨ Future Improvements
Password length slider
Strength checker
Show/Hide password
Custom character options
Dark mode

👨‍💻 Author

Made by Anurag 🚀
