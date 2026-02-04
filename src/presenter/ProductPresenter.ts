// src/presenter/ProductPresenter.ts

import { ProductView } from '../view/ProductView';
import { Repository } from '../model/Repository';
import { Product } from '../model/Product';

export class ProductPresenter {
    private view: ProductView;
    private db: Repository;

    constructor(view: ProductView, db: Repository) {
        this.view = view;
        this.db = db;
    }

    presentProducts(): void {
        const products: Product[] = this.db.getProducts();
        for (const product of products) {
            const parsedPrice: string = "$ " + product.getPrice().toString();
            this.view.displayProduct(product.getName(), product.getDescription(), parsedPrice);
            if (product.getComments().length > 0) {
                this.view.displayCommentSection();
                for (const comment of product.getComments()) {
                    this.view.displayComment(comment.getAuthor(), comment.getText());
                }
            }
            this.view.separator();
        }
    }

    createProduct(name: string, description: string, price: string): void {
        const parsedPrice: number = parseFloat(price);
        const newProduct = new Product(name, description, parsedPrice);
        this.db.addProduct(newProduct);
    }
}
