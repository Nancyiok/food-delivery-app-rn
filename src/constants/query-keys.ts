export const QUERY_KEYS = {
	profile: 'get profile',
	products: 'get products',
	product: 'get product by slug',
	productsByCategory: 'get products by category',
	searchProducts: 'search products',
	categories: 'get categories',
	category: 'get category by slug'
} as const

export const MUTATION_KEYS = {
	login: 'login',
	signUp: 'signUp',
	toggleFavorite: 'toggle favorite',
	placeOrder: 'place order'
} as const
