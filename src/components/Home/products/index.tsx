import Catalog from '@/components/Catalog/Catalog'
import { useProducts } from '@/components/Catalog/useProducts'

import { HOME_PRODUCTS_LIMIT } from '@/constants/shop'

export const Products = () => {
	const { products, isLoading } = useProducts(HOME_PRODUCTS_LIMIT)

	return (
		<Catalog title='Products' products={products} isLoading={isLoading} />
	)
}
