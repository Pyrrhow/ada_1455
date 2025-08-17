import { Component, OnInit } from '@angular/core';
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
export class HomeComponent implements OnInit {
  products: IProduct[] = [];
  loading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.products = response.products;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar produtos', err);
        this.loading = false;
      }
    });
  }
}
