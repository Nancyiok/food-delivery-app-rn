import { useQuery } from '@tanstack/react-query'

import { CategoryService } from '@/services/category.service'

import { QUERY_KEYS } from '@/constants/query-keys'

export const useGetAllCategories = () => {
	const { data: categories, isLoading } = useQuery({
		queryKey: [QUERY_KEYS.categories],
		queryFn: () => CategoryService.getAll()
	})

	return { categories, isLoading }
}
