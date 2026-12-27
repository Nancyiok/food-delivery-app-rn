import Catalog from '../Catalog/Catalog'
import { useProducts } from '../Catalog/useProducts'
import Layout from '../layout/Layout/Layout'

const ExplorerFeature = () => {
	const { products, isLoading } = useProducts()

	return (
		<Layout>
			<Catalog
				title='Explorer'
				products={products}
				isLoading={isLoading}
			/>
		</Layout>
	)
}

export default ExplorerFeature
