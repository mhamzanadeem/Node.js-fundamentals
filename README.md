# Beginner Node.js HTTP Server

This project is a small learning-friendly Node.js server that uses only built-in modules:

- `http` for creating the web server
- `fs` for reading and writing files asynchronously
- `url` for reading the request path and query string

It includes routes for:

- `/`
- `/about`
- `/read`
- `/write`
- `/logs`

It also logs every incoming request to a log file with `fs.appendFile()`.

## Folder Structure

```text
.
├── data.txt
├── logs
│   └── .gitkeep
├── package.json
├── README.md
└── src
    ├── server.js
    └── utils
        ├── fileHelpers.js
        └── requestLogger.js
```

## Installation

1. Make sure Node.js is installed.
2. Open this project folder in your terminal.
3. Install dependencies:

```bash
npm install
```

This project does not use external packages, so `npm install` mainly creates a local lockfile if needed.

## Run the Server

Start the server:

```bash
npm start
```

Run the server in watch mode during development:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:3000
```

## Routes

### `/`

Returns a welcome message.

### `/about`

Returns a short explanation of the project.

### `/read`

Reads `data.txt` asynchronously with `fs.readFile()` and returns its contents.

### `/write`

Appends a new timestamped message to `data.txt` asynchronously with `fs.appendFile()`.

### `/logs`

Reads the request log file and returns all recorded requests.

## How Request Logging Works

Every request is logged with:

- HTTP method
- URL
- timestamp

The server uses `fs.appendFile()` so logging does not block the event loop while the file is being updated.

## Event Loop Explained

Node.js uses a single-threaded event loop to handle many tasks efficiently.

When a request comes in, Node.js can start work, then continue accepting other requests instead of waiting for slow operations like file access to finish.

Here is the basic flow:

1. A request arrives at the HTTP server.
2. The server begins handling the request.
3. If the request needs file reading or writing, Node.js sends that work to its asynchronous file system APIs.
4. While the file operation is happening, the event loop stays free to handle other requests.
5. When the file operation finishes, Node.js receives the result and sends the response.

This is why Node.js remains responsive even when reading files. The server does not sit idle and wait; it lets the file system work happen asynchronously and comes back to it later.

## Asynchronous File Operations

This project uses:

- `fs.readFile()` to read `data.txt`
- `fs.appendFile()` to add logs and append to `data.txt`

These functions are asynchronous, which means Node.js starts the operation and continues running other code. That is different from synchronous file functions, which block the entire process until the file operation finishes.

## Why Use `http` Instead of Express?

This project is intentionally built with the built-in `http` module so you can learn the core mechanics of Node.js without a framework hiding the details.

Using `http` helps you understand:

- how request and response objects work
- how routing can be done manually
- how status codes and headers are set
- how file operations fit into the event loop

Express is great for real applications, but `http` is a better teaching tool for this exercise.

## Testing the Routes

You can test the routes in a browser or with `curl`.

### Browser

Open these URLs one by one:

- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/read`
- `http://localhost:3000/write`
- `http://localhost:3000/logs`

### curl

```bash
curl http://localhost:3000/
curl http://localhost:3000/about
curl http://localhost:3000/read
curl http://localhost:3000/write
curl http://localhost:3000/logs
```

## Interview Questions and Answers

### What is the Event Loop?

The event loop is the mechanism that lets Node.js handle asynchronous work without blocking the main thread. It checks for completed tasks and runs their callbacks when the results are ready.

### What is the difference between synchronous and asynchronous file operations?

Synchronous file operations block the program until the file task finishes. Asynchronous file operations allow Node.js to continue doing other work while the file task runs in the background.

### Why use the `http` module instead of Express in this project?

Using `http` keeps the project focused on core Node.js concepts. It makes routing, status codes, and request handling easier to understand at a low level.

### What are npm and `package.json`?

npm is Node Package Manager. It is used to manage packages and run project scripts. `package.json` is the file that stores project metadata, scripts, and dependency information.

### What are npm scripts?

npm scripts are shortcuts defined in `package.json` that run commands like `npm start` or `npm run dev`. They make common tasks easier to remember and execute.

## What To Look For

After starting the server, you should see:

- plain text responses for each route
- a growing `logs/request.log` file
- updated content in `data.txt` after visiting `/write`

