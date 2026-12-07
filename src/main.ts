import { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";
import { sortByName, sortByPrice } from "./utils/sortProducts";

const laptop = new PhysicalProduct(1000, "P001", "Laptop", 2.5);
const ebook = new DigitalProduct(20, "D001", "E-book", 5);
const products: Product[] = [laptop, ebook];

for (const product of products) {
  console.log(product.displayDetails());
  console.log(`Price with tax: $${calculateTax(product).toFixed(2)}`);
  console.log("--------------------");
}

console.log(`Laptop weight: ${laptop.formattedWeight}`);
console.log(`E-book file size: ${ebook.formattedFileSize}`);

console.log("Products sorted by name:");
for (const product of sortByName(products)) {
  console.log(product.name);
}

console.log("Products sorted by price:");
for (const product of sortByPrice(products)) {
  console.log(`${product.name}: $${product.price.toFixed(2)}`);
}

console.log(`Price for 10 laptops with bulk discount: $${laptop.getBulkPrice(10).toFixed(2)}`);

laptop.applyDiscount(10);
console.log(`Laptop price after 10% discount: $${laptop.price.toFixed(2)}`);
