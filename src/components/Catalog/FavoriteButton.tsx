import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FC } from 'react'
import { Pressable } from 'react-native'

import { UserService } from '@/services/user.service'

import { cn } from '@/utils/cn'

import { useProfile } from '../Profile/useProfile'
import { MaterialIcon } from '../ui/MaterialIcon'

import { MUTATION_KEYS, QUERY_KEYS } from '@/constants/query-keys'
import { HIT_SLOP } from '@/constants/ui'

interface IFavoriteButton {
	productId: string
}

const FavoriteButton: FC<IFavoriteButton> = ({ productId }) => {
	const { profile } = useProfile()
	const queryClient = useQueryClient()

	const { mutate, isPending } = useMutation({
		mutationKey: [MUTATION_KEYS.toggleFavorite],
		mutationFn: () => UserService.toggleFavorite(productId),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.profile] })
	})

	if (!profile) return null

	const isFavorite = profile.favorites.some(({ id }) => id === productId)

	return (
		<Pressable
			onPress={() => mutate()}
			disabled={isPending}
			hitSlop={HIT_SLOP}
			accessibilityRole='button'
			accessibilityLabel={
				isFavorite ? 'Remove from favorites' : 'Add to favorites'
			}
			className='absolute right-2 top-2 rounded-full bg-surface p-2'
		>
			<MaterialIcon
				name={isFavorite ? 'heart' : 'heart-outline'}
				size={20}
				className={cn('text-placeholder', isFavorite && 'text-danger')}
			/>
		</Pressable>
	)
}

export default FavoriteButton
