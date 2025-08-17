import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent implements OnInit {
  cartCount = 0;
  searchControl = new FormControl('');

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.length;
    });

    // Emitindo evento de busca
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300), // espera 300ms antes de emitir
        distinctUntilChanged() // só emite se o valor mudar de fato
      )
      .subscribe(value => {
        const searchEvent = new CustomEvent('searchProducts', { detail: value });
        window.dispatchEvent(searchEvent); // dispara evento global
      });
  }
}
