# JavaScript API Fetching Practice Projects

## About The Projects

This repository contains two beginner-friendly JavaScript projects developed to understand API integration, asynchronous JavaScript, and DOM manipulation.

These projects demonstrate how to fetch data from external APIs and dynamically display the received information on a webpage.

## Projects Included

### 1. Random Dog Image Generator

A simple web application that fetches and displays a random dog image whenever the user clicks the **Click Me** button.

**Features:**
- Fetches random dog images using the Dog CEO API.
- Uses the Fetch API to request external data.
- Handles asynchronous operations using `async/await`.
- Converts API responses into JSON format.
- Dynamically updates the image using JavaScript DOM manipulation.
- Displays a new random dog image on every button click.
- Searching user data and pagination.

**API Used:** [Dog CEO API](https://dog.ceo/dog-api/)

**API Endpoint:**
`https://dog.ceo/api/breeds/image/random`

### 2. User Posts Fetching

A web application that fetches user posts from JSONPlaceholder and dynamically displays them in a responsive card layout.

**Features:**
- Fetches multiple posts from an external API.
- Uses Fetch API and `async/await`.
- Converts API response data into JSON.
- Uses `map()` to iterate through the fetched data.
- Creates HTML elements dynamically using `document.createElement()`.
- Displays User ID, Post ID, Title, and Body.
- Uses `innerHTML` to insert dynamic content.
- Uses `append()` to add dynamically created elements to the webpage.
- Displays posts using CSS Grid.
- Includes responsive styling and hover effects.

**API Used:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

**API Endpoint:**
`https://jsonplaceholder.typicode.com/posts`

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Async/Await
- JSON
- DOM Manipulation
- CSS Grid
- Responsive Web Design

## Concepts Learned

Through these projects, I practiced and learned:

1. Understanding how APIs work.
2. Fetching external data using the Fetch API.
3. Working with Promises and asynchronous JavaScript.
4. Using `async` and `await`.
5. Converting API responses into JSON using `.json()`.
6. Accessing and displaying API response data.
7. Creating HTML elements dynamically using JavaScript.
8. Manipulating element attributes and properties.
9. Updating image sources dynamically.
10. Handling button click events using `addEventListener()`.
11. Iterating through arrays using `map()`.
12. Applying CSS styling to dynamically created elements.
13. Creating responsive layouts using CSS Grid.

## Project Structure

```text
Data-fetching/
│
├── Random-Dog-Image/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── User-Posts/
│   ├── user.html
│   ├── user.css
│   └── user.js
│
└── README.md
```

## How to Run

1. Clone this repository.
2. Open the project folder in VS Code.
3. Open the HTML file in your browser using Live Server.
4. For the Random Dog Image Generator, click the button to fetch a random dog image.
5. For User Posts Fetching, open the page to load and display posts automatically.

## Learning Objective

The main objective of these projects is to build a practical understanding of API integration and asynchronous JavaScript while learning how to fetch external data and dynamically update webpage content using DOM manipulation.

---

**Developed as part of my JavaScript learning journey.**
