const { log } = require("console");
const fs = require("fs");

fs.readFileSync("hello.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
