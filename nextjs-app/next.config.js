/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("path");

/** @type {import('next').NextConfig} */
module.exports = {
  turbopack: {
    // Force the root to your workspace (GamingPlus), not /nextjs-app/app
    root: path.resolve(__dirname, ".."),
  },
};
