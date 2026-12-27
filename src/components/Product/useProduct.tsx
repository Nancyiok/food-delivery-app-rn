import { useQuery } from '@tanstack/react-query'

import { ProductService } from '@/services/product.service'

export const useProduct = (slug: string) => {
	const { data: product, isLoading } = useQuery({
		queryKey: ['get product by slug', slug],
		queryFn: () => ProductService.getBySlug(slug),
		retry: false
	})

	return { product, isLoading }
}
