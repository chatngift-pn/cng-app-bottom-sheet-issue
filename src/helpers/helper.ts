const getPricing = (
  product: any,
): {currency: 'EUR'; price: string; rrp: string | null} => {
  // console.log('getPricing called with product price:', product.prices);
  // console.log('getPricing called with product rrp:', product.rrp);
  const euroPrice = product.prices?.find((p: any) => p.currency === 'EUR');
  const euroRrp = product.rrp?.find((r: any) => r.currency === 'EUR');

  // console.log('EUR: ', euroPrice);
  // console.log('RRP: ', euroRrp);
  // console.log('rrp floating:::', parseFloat(euroRrp.amount));
  // console.log(
  //   'ssss',
  //   euroRrp && euroRrp.amount && parseFloat(euroRrp.amount) > 0
  //     ? euroRrp.amount.toFixed(2)
  //     : null,
  // );

  const result: any = {
    currency: 'EUR',
    price: euroPrice ? euroPrice.amount.toFixed(2) : '0.00',
    rrp:
      euroRrp && euroRrp.amount && parseFloat(euroRrp.amount) > 0
        ? euroRrp.amount.toFixed(2)
        : null,
    // rrp: euroRrp ? euroRrp.amount.toFixed(2) : null,
  };
  return result;
};

const text = {
  readable: (str: string) => {
    return str
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
};

export const helper = {
  getPricing,
  text,
};
