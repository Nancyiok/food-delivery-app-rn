import { useQuery } from '@tanstack/react-query'

import { UserService } from '@/services/user.service'

import { QUERY_KEYS } from '@/constants/query-keys'

export const useProfile = () => {
	const { data: profile, isLoading } = useQuery({
		queryKey: [QUERY_KEYS.profile],
		queryFn: () => UserService.getProfile()
	})
	return { profile, isLoading }
}
