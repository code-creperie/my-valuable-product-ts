// src/view/ProductView.ts
import { ProductPresenter } from '../presenter/ProductPresenter';

export interface ProductView {
    setPresenter(presenter: ProductPresenter): void;
    displayMainMenu(): Promise<void>;
    displayProduct(name: string, description: string, price: string): void;
    displayComment(author: string, text: string): void;
    displayCommentSection(): void;
    promptForNewProduct(): Promise<void>;
    separator(): void;
}
