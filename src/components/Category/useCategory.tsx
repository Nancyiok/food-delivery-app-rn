import { useQuery } from '@tanstack/react-query'

import { CategoryService } from '@/services/category.service'
import { ProductService } from '@/services/product.service'

export const useCategory = (slug: string) => {
	const { data: category, isLoading: isCategoryLoading } = useQuery({
		queryKey: ['get category by slug', slug],
		queryFn: () => CategoryService.getBySlug(slug),
		retry: false
	})

	const { data: products, isLoading: isProductsLoading } = useQuery({
		queryKey: ['get products by category', slug],
		queryFn: () => ProductService.getByCategory(slug),
		enabled: !!category,
		retry: false
	})

	return { category, products, isCategoryLoading, isProductsLoading }
}
