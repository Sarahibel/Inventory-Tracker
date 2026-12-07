import { Product } from "./Product";

export class DigitalProduct extends Product {
  fileSize: number;

  constructor(price: number, sku: string, name: string, fileSize: number) {
    super(price, sku, name);
    this.fileSize = fileSize;
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  getPriceWithTax(): number {
    return this.price;
  }
}
