import { Component } from '@angular/core';
import { CartService } from '../../services/cart';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu {
  cartCount = 0;
  constructor(private cartService: CartService) {}

    ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.length;
    });
  }
}
