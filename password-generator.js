let generatePassword = require("generate-password");
const { log } = require("node:console");

function createPassword() {
  let password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  console.log("Generated Password:", password);
}

createPassword();
