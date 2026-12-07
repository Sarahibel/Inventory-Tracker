Inventory Tracker

This is a simple TypeScript program that tracks physical and digital products
It displays product details, calculates tax, sorts products, and applies discounts.

Critical Thinking

1. How does TypeScript enforce type safety?

TypeScript checks that we use the right kind of data. For example, the price should be a number, so TypeScript shows an error if we try to use text instead.

2. How did inheritance reduce code duplication?

Both physical and digital products need a name, SKU, and price. We put these in the Product class once, and both product types can use them.

3.  What are the benefits of access modifiers?

Access modifiers help us control where information can be used. For example, private keeps a property inside its class, while public lets other parts of the program use it. protected lets the class and its subclasses use it. This can help prevent unwanted changes.

4. How would polymorphism help add a subscription product?

We could create a SubscriptionProduct with its own way of calculating tax. The same loop could still work, just as it does with physical and digital products.
