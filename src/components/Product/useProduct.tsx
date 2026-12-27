import { useQuery } from '@tanstack/react-query'

import { ProductService } from '@/services/product.service'

import { QUERY_KEYS } from '@/constants/query-keys'

export const useProduct = (slug: string) => {
	const { data: product, isLoading } = useQuery({
		queryKey: [QUERY_KEYS.product, slug],
		queryFn: () => ProductService.getBySlug(slug),
		retry: false
	})

	return { product, isLoading }
}
