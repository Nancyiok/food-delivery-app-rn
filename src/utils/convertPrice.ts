import { CURRENCY, PRICE_LOCALE } from '@/constants/shop'

export const convertPrice = (price: number) => {
	return price.toLocaleString(PRICE_LOCALE, {
		style: 'currency',
		currency: CURRENCY
	})
}
