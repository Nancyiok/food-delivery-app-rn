import { FC } from 'react'
import { View } from 'react-native'

import Heading from '@/components/ui/Heading'

import Catalog from '../Catalog/Catalog'
import Layout from '../layout/Layout/Layout'
import EmptyState from '../ui/EmptyState'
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
			<Catalog
				products={searchTerm ? products : []}
				isLoading={!!searchTerm && isLoading}
				emptyState={
					<EmptyState
						image={require('@/assets/images/search-food.svg')}
						title={
							searchTerm
								? 'Nothing found'
								: 'What would you like to eat?'
						}
						text={
							searchTerm
								? 'Try another product name'
								: 'Start typing a product name'
						}
					/>
				}
			/>
		</Layout>
	)
}

export default Search
