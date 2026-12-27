import { FC } from 'react'
import { View } from 'react-native'

import Heading from '@/components/ui/Heading'

import Catalog from '../Catalog/Catalog'
import Layout from '../layout/Layout/Layout'
import { FormInput } from '../ui/FormInput'

import { useSearch } from './useSearch'

const Search: FC = () => {
	const { searchTerm, isLoading, control, products } = useSearch()

	return (
		<Layout>
			<Heading>Search</Heading>
			<View className='mt-3'>
				<FormInput
					placeholder='Search products...'
					name='searchTerm'
					manualControl={control}
					keyboardType='web-search'
				/>
			</View>
			{!!searchTerm && (
				<View className='mt-2'>
					<Catalog products={products} isLoading={isLoading} />
				</View>
			)}
		</Layout>
	)
}

export default Search
