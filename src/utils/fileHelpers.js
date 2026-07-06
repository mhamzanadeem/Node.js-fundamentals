const fs = require("fs");
const path = require("path");

const dataFilePath = path.join(__dirname, "..", "..", "data.txt");

function readDataFile(callback) {
  fs.readFile(dataFilePath, "utf8", (error, data) => {
    if (error) {
      callback(error);
      return;
    }

    callback(null, data);
  });
}

function appendToDataFile(text, callback) {
  fs.appendFile(dataFilePath, text, "utf8", (error) => {
    if (error) {
      callback(error);
      return;
    }

    callback(null);
  });
}

module.exports = {
  dataFilePath,
  readDataFile,
  appendToDataFile,
};
