// Reads app.json, and adds the website sub-folder (baseUrl) only when building for GitHub Pages.
// Locally (npm run web) nothing changes. The deploy workflow sets EXPO_BASE_URL to "/<repo-name>".
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    ...(process.env.EXPO_BASE_URL ? { baseUrl: process.env.EXPO_BASE_URL } : {}),
  },
});
