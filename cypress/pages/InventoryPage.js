class InventoryPage {
  title() { return cy.get('.title'); }
  addToCart(productSlug) { cy.get(`[data-test="add-to-cart-${productSlug}"]`).click(); }
  removeFromCart(productSlug) { cy.get(`[data-test="remove-${productSlug}"]`).click(); }
  cartBadge() { return cy.get('.shopping_cart_badge'); }
  openCart() { cy.get('.shopping_cart_link').click(); }
  sortBy(option) { cy.get('[data-test="product-sort-container"]').select(option); }
  productNames() { return cy.get('.inventory_item_name'); }
  productPrices() { return cy.get('.inventory_item_price'); }
}
export default new InventoryPage();
