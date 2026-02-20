import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {

  products = [
    {
      name: 'Fresh Honey',
      price: 320,
      available: true,
      category: 'Pantry',
      image: 'https://placehold.co/300x200/d4a843/5c3d0e?text=Fresh+Honey'
    },
    {
      name: 'Organic Eggs',
      price: 180,
      available: false,
      category: 'Dairy',
      image: 'https://placehold.co/300x200/e8d5a3/5c3d0e?text=Organic+Eggs'
    },
    {
      name: 'Garden Tomatoes',
      price: 95,
      available: true,
      category: 'Vegetables',
      image: 'https://placehold.co/300x200/c0392b/ffffff?text=Garden+Tomatoes'
    },
    {
      name: 'Fresh Milk',
      price: 120,
      available: true,
      category: 'Dairy',
      image: 'https://placehold.co/300x200/f5f0e8/5c3d0e?text=Fresh+Milk'
    }
  ];

  cartCount: number = 0;
  cartTotal: number = 0;
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Pantry', 'Dairy', 'Vegetables'];

  get filteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  addToCart(product: any) {
    this.cartCount++;
    this.cartTotal += product.price;
    alert(product.name + ' added to cart!');
  }

  filterBy(category: string) {
    this.selectedCategory = category;
  }
}