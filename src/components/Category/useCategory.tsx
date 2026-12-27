import { useQuery } from '@tanstack/react-query'

import { CategoryService } from '@/services/category.service'
import { ProductService } from '@/services/product.service'

import { QUERY_KEYS } from '@/constants/query-keys'

export const useCategory = (slug: string) => {
	const { data: category, isLoading: isCategoryLoading } = useQuery({
		queryKey: [QUERY_KEYS.category, slug],
		queryFn: () => CategoryService.getBySlug(slug),
		retry: false
	})

	const { data: products, isLoading: isProductsLoading } = useQuery({
		queryKey: [QUERY_KEYS.productsByCategory, slug],
		queryFn: () => ProductService.getByCategory(slug),
		enabled: !!category,
		retry: false
	})

	return { category, products, isCategoryLoading, isProductsLoading }
}
