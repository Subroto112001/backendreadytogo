#!/usr/bin/env node

const { spawn } = require("child_process");

// --- Define the list of packages to be installed ---
const packagesToInstall = [
  "express",
  "nodemon",
  "dotenv",
  "mongoose",
  "axios",
  "bcrypt",
  "bwip-js",
  "cloudinary",
  "cookie-parser",
  "cors",
  "joi",
  "jsonwebtoken",
  "multer",
  "nodemailer",
  "qrcode",
  "slugify",
  "socket.io",
  "socket.io-client",
];
// add there more npm package name if you need

console.log(
  `Installing your ${packagesToInstall.length} personal packages...`
);

// Spawn the child process to run 'npm install'
const installProcess = spawn("npm", ["install", ...packagesToInstall], {
  // 'shell: true' ensures cross-platform compatibility (especially Windows)
  shell: true,
  // 'stdio: "inherit"' pipes the child process's output directly to the main terminal
  stdio: "inherit",
});

installProcess.on("close", (code) => {
  if (code === 0) {
    console.log("\n✅ All packages installed successfully!");
  } else {
    console.error(`\n❌ Installation failed with code ${code}`);
  }
});
