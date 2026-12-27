import { useQuery } from '@tanstack/react-query'

import { ProductService } from '@/services/product.service'

import { QUERY_KEYS } from '@/constants/query-keys'

export const useProducts = (limit?: number) => {
	const { data: products, isLoading } = useQuery({
		queryKey: [QUERY_KEYS.products],
		queryFn: () => ProductService.getAll(),
		select: data => data.slice(0, limit)
	})

	return { products, isLoading }
}
