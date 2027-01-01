import { useMemo } from 'react'
import { useForm } from 'react-hook-form'

import { useDebounce } from '@/hooks/useDebounce'

import { ISearchFormData } from './search.interface'
import { SEARCH_DEBOUNCE_MS } from '@/constants/ui'

export const useSearchForm = () => {
	const { control, watch } = useForm<ISearchFormData>({
		mode: 'onChange',
		defaultValues: { searchTerm: '' }
	})

	const searchTerm = watch('searchTerm')
	const debouncedSearch = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS)
	return useMemo(
		() => ({
			debouncedSearch,
			searchTerm,
			control
		}),
		[searchTerm, debouncedSearch, control]
	)
}
