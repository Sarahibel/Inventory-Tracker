import { Product } from "./Product";
import { DiscountableProduct } from "./DiscountableProduct";

export class PhysicalProduct extends Product implements DiscountableProduct {
  weight: number;

  constructor(price: number, sku: string, name: string, weight: number) {
    super(price, sku, name);
    this.weight = weight;
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  getPriceWithTax(): number {
    return this.price * 1.1;
  }

  applyDiscount(percent: number): void {
    if (percent >= 0 && percent <= 100) {
      this.price = this.price - this.price * (percent / 100);
    }
  }

  getBulkPrice(quantity: number): number {
    let total = this.getPriceWithTax() * quantity;

    // Give a 10% discount when buying 10 or more items
    if (quantity >= 10) {
      total = total * 0.9;
    }

    return total;
  }
}
