import Layout from '../layout/Layout/Layout'

import Banner from './Banner'
import Header from './Header'
import Categories from './categories/Categories'

const HomeFeature = () => {
	return (
		<Layout>
			<Header />
			<Banner />
			<Categories />
		</Layout>
	)
}

export default HomeFeature
