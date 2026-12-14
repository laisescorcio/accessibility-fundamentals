import { injectAxe, checkA11y } from "cypress-axe";

describe("Contexto Cypress básico", () => {
  // Contexto
  context("Contexto 1", () => {
    it("Imagens possuem atributo alt", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.get("img").then((image) => {
        expect(image).have.attr("alt");
      });
    });

    it("Contém H1", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.get("h1").should("be.visible");
    });

    it("Contém Main", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.get("main").should("be.visible");
    });

    it("Validação total de acessibilidade", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      injectAxe();
      cy.checkA11y();
    });
    it.only("Validação total de acessibilidade", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.pageAccessibility();
    });
    it.only("Validação do H1 de acessibilidade", () => {
      cy.visit(
        "https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm",
      );
      cy.componentAccessibility("h1");
    });
  });
});
