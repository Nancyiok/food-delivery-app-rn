import Catalog from '../Catalog/Catalog'
import { useProfile } from '../Profile/useProfile'
import Layout from '../layout/Layout/Layout'
import EmptyState from '../ui/EmptyState'

const FavoritesFeature = () => {
	const { profile, isLoading } = useProfile()

	return (
		<Layout>
			<Catalog
				title='Favorites'
				products={profile?.favorites}
				isLoading={isLoading}
				emptyState={
					<EmptyState
						image={require('@/assets/images/empty-favorites.svg')}
						title='No favorites yet'
						text='Tap the heart on a product to save it here'
					/>
				}
			/>
		</Layout>
	)
}

export default FavoritesFeature
