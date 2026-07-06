const http = require("http");
const { URL } = require("url");
const { appendToDataFile, readDataFile } = require("./utils/fileHelpers");
const { logRequest, readLogs } = require("./utils/requestLogger");

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

function sendTextResponse(res, statusCode, message) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
  });
  res.end(message);
}

function handleReadRoute(res) {
  readDataFile((error, data) => {
    if (error) {
      sendTextResponse(res, 500, "Error reading data.txt");
      return;
    }

    sendTextResponse(res, 200, `Contents of data.txt:\n\n${data}`);
  });
}

function handleWriteRoute(res) {
  const timestamp = new Date().toISOString();
  const lineToAdd = `New line added at ${timestamp}\n`;

  appendToDataFile(lineToAdd, (error) => {
    if (error) {
      sendTextResponse(res, 500, "Error writing to data.txt");
      return;
    }

    sendTextResponse(res, 201, `Data written successfully:\n${lineToAdd}`);
  });
}

function handleLogsRoute(res) {
  readLogs((error, logs) => {
    if (error) {
      sendTextResponse(res, 500, "Error reading request logs");
      return;
    }

    const output = logs.trim() ? logs : "No logs have been written yet.";
    sendTextResponse(res, 200, `Request Logs:\n\n${output}`);
  });
}

const server = http.createServer((req, res) => {
  logRequest(req.method, req.url);

  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = requestUrl.pathname;

  if (req.method !== "GET") {
    sendTextResponse(res, 405, "Method Not Allowed. Use GET for this demo project.");
    return;
  }

  if (pathname === "/") {
    sendTextResponse(res, 200, "Welcome to the beginner-friendly Node.js HTTP server.");
    return;
  }

  if (pathname === "/about") {
    sendTextResponse(
      res,
      200,
      "This project teaches the Node.js http module, fs module, file logging, and the event loop."
    );
    return;
  }

  if (pathname === "/read") {
    handleReadRoute(res);
    return;
  }

  if (pathname === "/write") {
    handleWriteRoute(res);
    return;
  }

  if (pathname === "/logs") {
    handleLogsRoute(res);
    return;
  }

  sendTextResponse(res, 404, "Route not found.");
});

server.on("error", (error) => {
  console.error("Server failed to start:", error.message);
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
