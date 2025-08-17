import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../models/product.model';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-card-produto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './card-produto.html',
  styleUrls: ['./card-produto.scss']
})
export class CardProduto {
  @Input() product!: IProduct;
}
