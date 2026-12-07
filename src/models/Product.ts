export class Product {
  price: number;
  sku: string;
  name: string;

  constructor(price: number, sku: string, name: string) {
    this.price = price;
    this.sku = sku;
    this.name = name;
  }

  displayDetails(): string {
    return `Product Name: ${this.name}, SKU: ${this.sku}, Price: $${this.price.toFixed(2)}`;
  }

  getPriceWithTax(): number {
    return this.price;
  }
}
