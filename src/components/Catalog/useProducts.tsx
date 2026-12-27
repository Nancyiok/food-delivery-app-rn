import { useQuery } from '@tanstack/react-query'

import { ProductService } from '@/services/product.service'

export const useProducts = (limit: number | undefined) => {
	const { data: products, isLoading } = useQuery({
		queryKey: ['get products'],
		queryFn: () => ProductService.getAll(),
		select: data => data.slice(0, limit)
	})

	return { products, isLoading }
}
