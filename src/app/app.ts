import { ChangeDetectorRef, Component, OnInit, OnDestroy, signal, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ProductService } from './services/product-service';
import { Observable, Subscription } from 'rxjs';
import { Product } from './models/product.model';
import { AuthService } from './services/auth-service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule,RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('DebuggingPractice');
  constructor(
    private productService: ProductService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object,
    private auth: AuthService
  ){}

    // ADD THIS LINE 👇
  isLoggedIn$?: Observable<boolean>;
  productsList: Product[] = [];

  showLoginPopup = false;
  username = '';
  password = '';
  isLoggedIn = false;
private authSub?: Subscription;

ngOnInit(): void {
  this.isLoggedIn$ = this.auth.isLoggedIn$;
  // subscribe auth state
  this.authSub = this.auth.isLoggedIn$.subscribe((v) => {
    this.isLoggedIn = v;
    if (this.isLoggedIn) {
      this.loadProducts();
    } else {
      // clear product list when logged out
      this.productsList = [];
    }
    this.cdr.detectChanges();
  });

  console.log();
}

// cleanup
ngOnDestroy(): void {
  this.authSub?.unsubscribe();
}

 loadProducts() {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.productsList = data;
        this.cdr.detectChanges(); 
        // console.log(this.products);
        // console.log(this.products[0])
      },
      error: (err) => {
        console.error('Error fetching products', err);
      }
    });
  }

  // Open login popup
  openLogin() {
    this.showLoginPopup = true;
  }

  // Close login popup
  closeLogin() {
    this.showLoginPopup = false;
    this.username = '';
    this.password = '';
  }

  // Login
  doLogin() {
    if (!isPlatformBrowser(this.platformId)) { return; } this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.closeLogin();
        this.router.navigate(['/list']);
      },
      error: () => {
        alert("Login failed");
      }
    });
  }

  // Logout
  logout() {
if (!isPlatformBrowser(this.platformId)) { return; } this.auth.logout();    this.router.navigate(['/']);
  }


}
