import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../../services/auth.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isCollapsed = true;
  cartItemCount = 0;
  isLoggedIn = false;
  user: any = null;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      this.user = user;
    });

    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  openCartModal(content: any): void {
    this.modalService.open(content, { size: 'lg' });
  }

  searchProducts(searchTerm: string): void {
    if (searchTerm.trim()) {
      this.router.navigate(['/products'], { queryParams: { search: searchTerm } });
    }
  }
}
