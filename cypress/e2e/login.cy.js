describe("Skenario E2E admin (baca saja)", () => {
  beforeEach(() => {
    cy.loginAsAdmin();
  });

  it("TC-SKK-ADM-001 - login admin berhasil dan dashboard tampil", () => {
    cy.contains("h3", "Dashboard").should("be.visible");
    cy.screenshot("TC-SKK-ADM-001-01-login-admin-dashboard", {
      capture: "viewport",
    });
  });

  it("TC-SKK-ADM-002 - admin dapat melihat daftar kendaraan", () => {
    cy.visit("/kendaraan/");

    cy.contains("h3", "Data Kendaraan").should("be.visible");
    cy.get("table thead").should("contain.text", "Plat Nomor");
    cy.screenshot("TC-SKK-ADM-002-02-daftar-kendaraan", {
      capture: "viewport",
    });
  });

  it("TC-SKK-ADM-003 - admin dapat melihat laporan harian", () => {
    cy.visit("/laporan/");

    cy.contains("h3", "Laporan Harian").should("be.visible");
    cy.get('input[name="tanggal"]').should("be.visible");
    cy.get("#tbl-laporan thead").should("contain.text", "Kendaraan");
    cy.screenshot("TC-SKK-ADM-003-03-laporan-harian", {
      capture: "viewport",
    });
  });
});
