const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

config.resolver.blockList = [/\/\._[^/]*$/, /\.DS_Store$/];

module.exports = withNativeWind(config, { input: './global.css' });
