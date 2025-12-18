import { Component, OnInit } from '@angular/core';
import { ProductService, Product, ProductListResponse } from '../../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products$: Observable<ProductListResponse>;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {
    this.products$ = this.route.queryParams.pipe(
      switchMap(params => {
        const category = params['category'];
        const search = params['search'];
        return this.productService.getProducts(0, 12, 'name,asc', category, search);
      })
    );
  }

  ngOnInit(): void {}
}
