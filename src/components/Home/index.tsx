import Layout from '../layout/Layout/Layout'

import Banner from './Banner'
import Header from './Header'
import Categories from './categories/Categories'
import { Products } from './products'

const HomeFeature = () => {
	return (
		<Layout>
			<Header />
			<Banner />
			<Categories />
			<Products />
		</Layout>
	)
}

export default HomeFeature
