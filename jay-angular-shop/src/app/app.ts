import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'Harvest Haven Farm Shop';

  products = [
    {
      name: 'Fresh Honey',
      price: '₱320.00',
      description: 'Pure raw honey straight from our beehives',
      image: 'https://placehold.co/300x300/d4a843/5c3d0e?text=Fresh+Honey'
    },
    {
      name: 'Organic Eggs',
      price: '₱180.00',
      description: 'Free-range eggs from happy hens',
      image: 'https://placehold.co/300x300/e8d5a3/5c3d0e?text=Organic+Eggs'
    },
    {
      name: 'Garden Tomatoes',
      price: '₱95.00',
      description: 'Sun-ripened heirloom tomatoes',
      image: 'https://placehold.co/300x300/c0392b/fff?text=Tomatoes'
    }
  ];

  cartCount = 0;

  addToCart(productName: string): void {
    this.cartCount++;
    alert(productName + ' added to cart! 🧺');
  }
}