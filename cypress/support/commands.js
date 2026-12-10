// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("loginAsAdmin", () => {
  cy.env(["adminUsername", "adminPassword"], { log: false }).then(
    ({ adminUsername, adminPassword }) => {
      if (!adminUsername || !adminPassword) {
        throw new Error(
          "Set SKK_TEST_ADMIN_USERNAME dan SKK_TEST_ADMIN_PASSWORD sebelum menjalankan test admin."
        );
      }

      cy.visit("/auth/login.php");
      cy.get('input[name="username"]').type(adminUsername, { log: false });
      cy.get('input[name="password"]').type(adminPassword, { log: false });
      cy.contains("button", "Masuk").click();
      cy.location("pathname").should("include", "/dashboard/");
    }
  );
});