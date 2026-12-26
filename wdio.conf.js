export const config = {
  runner: 'local',
  specs: [
    './test/specs/**/*.js'
  ],
  maxInstances: 1,
  capabilities: [{
    browserName: 'tauri'
  }],
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  services: [
    ['tauri', {
      appBinaryPath: './src-tauri/target/debug/bendr-desktop',
      driverProvider: 'embedded'
    }]
  ],
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },
};
