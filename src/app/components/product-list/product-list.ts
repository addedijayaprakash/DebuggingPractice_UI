import {  ChangeDetectorRef, Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product-service';
import { Router, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,          //  👈 REQUIRED in Angular 17+
  imports: [FormsModule,CommonModule,NgFor],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  
})
export class ProductList {

  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    
  }

  ngOnInit(): void {
      this.loadProducts(); // Fetch products when component loads
  }


  //This is for Add Product Button upto Line : 65
  showAddPopup = false;

newProduct: Product = {
  productId: 0,
  productName: '',
  description: ''
};

openAddPopup() {
  this.newProduct = {
    productId: 0,
    productName: '',
    description: ''
  };
  
  this.showAddPopup = true;
}

closeAddPopup() {
  this.showAddPopup = false;
}

addProduct() {
  this.productService.create(this.newProduct).subscribe({
    next: () => {
      alert('Product added successfully!');
      this.loadProducts();     // refresh list
      this.showAddPopup = false; // close popup
    },
    error: (err) => console.error('Error adding product:', err)
  });
}



  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.cdr.detectChanges(); 
        // console.log(this.products);
        // console.log(this.products[0])
      },
      error: (err) => {
        console.error('Error fetching products', err);
      }
    });
  }



//This is for Edit Button upto Line : 83
showEditPopup = false;

selectedProduct: Product = {
  productId: 0,
  productName: '',
  description: ''
};

  editProduct(id: number) {
  this.productService.getById(id).subscribe({
    next: (data) => {
      this.selectedProduct = { ...data };    // clone data to avoid binding issues
      this.showEditPopup = true;
      this.cdr.detectChanges();
    },
    error: (err) => console.error('Error loading product', err)
  });
}

updateProduct() {
  this.productService.update(this.selectedProduct.productId, this.selectedProduct)
    .subscribe({
      next: () => {
        alert('Product updated successfully!');
        this.loadProducts(); // Refresh list
        this.showEditPopup = false; // Close popup
      },
      error: (err) => console.error('Error updating product', err)
    });
}


closePopup() {
  this.showEditPopup = false;
}

  

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(id).subscribe({
        next: () => {
          this.loadProducts(); // refresh list
        },
        error: (err) => {
          console.error('Error deleting product', err);
        }
      });
    }
  }

}
