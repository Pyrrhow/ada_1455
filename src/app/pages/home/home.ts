import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { IProduct } from '../../models/product.model';
import { CardProduto } from '../../components/card-produto/card-produto';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CardProduto],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  loading = true;

  private searchHandler = (event: Event) => {
    const value = (event as CustomEvent<string>).detail.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      p.title.toLowerCase().includes(value) ||
      p.description.toLowerCase().includes(value)
    );
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.products = response.products;
        this.filteredProducts = [...this.products]; // inicia sem filtro
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar produtos', err);
        this.loading = false;
      }
    });

    window.addEventListener('searchProducts', this.searchHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener('searchProducts', this.searchHandler);
  }
}
