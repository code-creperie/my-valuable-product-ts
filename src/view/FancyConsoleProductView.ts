// src/view/FancyConsoleProductView.ts

import * as readline from 'readline';
import { ProductView } from './ProductView';
import { ProductPresenter } from '../presenter/ProductPresenter';

export class FancyConsoleProductView implements ProductView {

    private presenter!: ProductPresenter;
    private rl: readline.Interface;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    setPresenter(presenter: ProductPresenter): void {
        this.presenter = presenter;
    }

    private question(prompt: string): Promise<string> {
        return new Promise((resolve) => {
            this.rl.question(prompt, (answer) => {
                resolve(answer);
            });
        });
    }

    async displayMainMenu(): Promise<void> {
        while (true) {
            console.log("\n✨" + "---".repeat(10) + " My Valuable Products " + "---".repeat(10) + "✨");
            console.log(" 🛍️  1. View Products");
            console.log(" ➕  2. Create Product");
            console.log(" 🚪  3. Exit");

            const choice = await this.question(" ➡️  Enter your choice: ");

            switch (choice) {
                case "1":
                    this.presenter.presentProducts();
                    break;
                case "2":
                    await this.promptForNewProduct();
                    break;
                case "3":
                    console.log(" 👋  Exiting... Thank you for visiting! 👋");
                    this.rl.close();
                    return;
                default:
                    console.log(" ⚠️  Invalid choice. Please try again. ⚠️");
            }
        }
    }

    displayProduct(name: string, description: string, price: string): void {
        console.log(" 🏷️  Name: " + name);
        console.log(" 📝  Description: " + description);
        console.log(" 💰 Price: " + price);
    }

    displayComment(author: string, text: string): void {
        console.log("    👤 " + author + ": \"" + text + "\"");
    }

    displayCommentSection(): void {
        console.log(" 💬 User Reviews:");
    }

    separator(): void {
        console.log("✨" + "---".repeat(20) + "✨");
    }

    async promptForNewProduct(): Promise<void> {
        console.log("\n ➕  Create New Product ➕ ");
        const name = await this.question(" 🏷️  Enter product name: ");
        const description = await this.question(" 📝  Enter product description: ");
        const price = await this.question(" 💰  Enter product price: ");

        this.presenter.createProduct(name, description, price);
        console.log(" ✅  Product created successfully! ✅ ");
    }
}
