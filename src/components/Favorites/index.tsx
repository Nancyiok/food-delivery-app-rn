import Catalog from '../Catalog/Catalog'
import { useProfile } from '../Profile/useProfile'
import Layout from '../layout/Layout/Layout'

const FavoritesFeature = () => {
	const { profile, isLoading } = useProfile()

	return (
		<Layout>
			<Catalog
				title='Favorites'
				products={profile?.favorites}
				isLoading={isLoading}
			/>
		</Layout>
	)
}

export default FavoritesFeature
