import { useQuery } from '@tanstack/react-query'

import { ProductService } from '@/services/product.service'

import { useSearchForm } from './useSearchForm'

export const useSearch = () => {
	const { searchTerm, debouncedSearch, control } = useSearchForm()

	const { data: products, isLoading } = useQuery({
		queryKey: ['search products', debouncedSearch],
		queryFn: () => ProductService.getAll(debouncedSearch),
		enabled: !!debouncedSearch
	})

	// debounce is still waiting, so show loading instead of "not found"
	const isWaiting = searchTerm !== debouncedSearch

	return {
		products,
		isLoading: isLoading || isWaiting,
		control,
		searchTerm
	}
}
