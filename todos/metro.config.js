const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Workaround for asset registry issue with React Navigation
config.resolver.assetExts.push("png", "jpg", "jpeg", "gif", "svg");

module.exports = config;

