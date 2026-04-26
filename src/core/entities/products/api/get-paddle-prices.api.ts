import { PaddleService } from '../services/paddle.service';
import type { PriceInfo } from '../services/paddle.service';

export async function getPaddlePrices(
  priceIds: string[],
  discountId?: string,
): Promise<PriceInfo[]> {
  return PaddleService.fetchPrices(priceIds, discountId);
}
