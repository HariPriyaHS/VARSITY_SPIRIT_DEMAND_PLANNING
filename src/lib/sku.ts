export interface ItemDetails {
  skuId: string;
  house: string;
  item: string;
  color: string;
}

export const SKU_EXAMPLE = 'DRFB-RHTWILL-100P90P';

const SKU_PATTERN =
  /^([A-Z]{2})([A-Z0-9]+)-([A-Z0-9]+)-(\d+[A-Z])(\d+[A-Z])$/i;

export const normalizeSkuId = (skuId: string): string =>
  skuId.trim().toUpperCase();

export const parseSkuId = (skuId: string): ItemDetails | null => {
  const normalizedSkuId = normalizeSkuId(skuId);
  const match = SKU_PATTERN.exec(normalizedSkuId);

  if (!match) {
    return null;
  }

  const [, house, style, fabric, itemCode, colorCode] = match;

  if (!house || !style || !fabric || !itemCode || !colorCode) {
    return null;
  }

  return {
    skuId: normalizedSkuId,
    house,
    item: `${style}-${fabric}-${itemCode}`,
    color: colorCode.toLowerCase(),
  };
};
