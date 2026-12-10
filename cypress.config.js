const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost/sistem_kontrol_kendaraan_bank_jatim",
    env: {
      adminUsername: process.env.SKK_TEST_ADMIN_USERNAME || "",
      adminPassword: process.env.SKK_TEST_ADMIN_PASSWORD || "",
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
