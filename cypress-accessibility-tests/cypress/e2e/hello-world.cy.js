describe("Contexto Cypress básico", () => {
  // Contexto
  context("Contexto 1", () => {
    it("Navegação de Página", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.get("img").then((image) => {
        expect(image).have.attr("alt");
      });

      // Texto alternativo
    });
  });
});
