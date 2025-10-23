module.exports = function (api) {
  api.cache(true);

  console.log(`[babel.config.js] Building with APP_ENV: '${process.env.APP_ENV}'`);

  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      [
        'module:react-native-dotenv',
        {
          moduleName: '@env',
          envName: 'APP_ENV',
          allowUndefined: false, // Fails build if a variable is missing
        },
      ],
      'react-native-reanimated/plugin', // This must be the last plugin
    ],
  };
};
