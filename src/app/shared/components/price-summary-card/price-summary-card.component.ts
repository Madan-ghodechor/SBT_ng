import { Component, input } from '@angular/core';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';

@Component({
  selector: 'app-price-summary-card',
  standalone: true,
  imports: [CurrencyFormatPipe],
  template: `
    <div class="price-summary-card">
      <h3 class="card-title">Fare Summary</h3>
      <div class="fare-row">
        <span>Base Fare</span>
        <span>{{ baseFare() | currencyFormat: currency() }}</span>
      </div>
      <div class="fare-row">
        <span>Taxes & Surcharges</span>
        <span>{{ taxes() | currencyFormat: currency() }}</span>
      </div>
      @if (discount() > 0) {
        <div class="fare-row discount">
          <span>Discount (Coupon Applied)</span>
          <span>- {{ discount() | currencyFormat: currency() }}</span>
        </div>
      }
      <hr />
      <div class="fare-row total">
        <strong>Total Amount</strong>
        <strong class="total-price">{{ totalAmount() | currencyFormat: currency() }}</strong>
      </div>
    </div>
  `,
  styles: [`
    .price-summary-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 1.25rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

      .card-title {
        font-size: 1.1rem;
        margin-top: 0;
        margin-bottom: 1rem;
        color: #1e293b;
      }
      .fare-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.6rem;
        font-size: 0.9rem;
        color: #475569;

        &.discount {
          color: #16a34a;
        }
        &.total {
          font-size: 1.05rem;
          color: #0f172a;
          margin-top: 0.6rem;
          .total-price {
            color: #d97706;
          }
        }
      }
      hr {
        border: none;
        border-top: 1px dashed #cbd5e1;
        margin: 0.75rem 0;
      }
    }
  `]
})
export class PriceSummaryCardComponent {
  readonly baseFare = input<number>(0);
  readonly taxes = input<number>(0);
  readonly discount = input<number>(0);
  readonly totalAmount = input<number>(0);
  readonly currency = input<string>('INR');
}

