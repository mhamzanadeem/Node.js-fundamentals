const fs = require("fs");
const path = require("path");

// Store logs in a dedicated folder so the project stays organized.
const logsDir = path.join(__dirname, "..", "..", "logs");
const logFilePath = path.join(logsDir, "request.log");

function ensureLogsDirectory() {
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }
}

function logRequest(method, url) {
  ensureLogsDirectory();

  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${method} ${url}\n`;

  fs.appendFile(logFilePath, logEntry, (error) => {
    if (error) {
      console.error("Failed to write request log:", error.message);
    }
  });
}

function readLogs(callback) {
  ensureLogsDirectory();

  fs.readFile(logFilePath, "utf8", (error, data) => {
    if (error) {
      if (error.code === "ENOENT") {
        callback(null, "");
        return;
      }

      callback(error);
      return;
    }

    callback(null, data);
  });
}

module.exports = {
  logRequest,
  readLogs,
  logFilePath,
};
