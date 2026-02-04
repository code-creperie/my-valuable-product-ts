// src/app.ts

import { Repository } from './model/Repository';
import { FancyConsoleProductView } from './view/FancyConsoleProductView';
import { ProductPresenter } from './presenter/ProductPresenter';
import { ProductView } from './view/ProductView';

const db = new Repository();

const view: ProductView = new FancyConsoleProductView();

const presenter = new ProductPresenter(view, db);
view.setPresenter(presenter);
view.displayMainMenu(); // We execute the main menu from the view directly