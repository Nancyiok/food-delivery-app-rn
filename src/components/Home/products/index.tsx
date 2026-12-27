import Catalog from '@/components/Catalog/Catalog'
import { useProducts } from '@/components/Catalog/useProducts'

export const Products = () => {
	const { products, isLoading } = useProducts(4)

	return (
		<Catalog title='Products' products={products} isLoading={isLoading} />
	)
}
