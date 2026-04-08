module.exports = {
  testEnvironment: 'jsdom',

  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
  },

  testMatch: [
    "**/*.test.js",
    "**/*.test.jsx",
    "**/*.spec.js",
    "**/*.spec.jsx",
  ],

  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
};
