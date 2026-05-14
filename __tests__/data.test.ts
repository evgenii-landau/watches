import { products, collections } from '@/lib/data'

describe('products data', () => {
  it('exports 4 products with required fields', () => {
    expect(products).toHaveLength(4)
    products.forEach(p => {
      expect(p).toHaveProperty('id')
      expect(p).toHaveProperty('name')
      expect(p).toHaveProperty('price')
      expect(p).toHaveProperty('image')
      expect(p).toHaveProperty('badge')
    })
  })
})

describe('collections data', () => {
  it('exports 3 collections with required fields', () => {
    expect(collections).toHaveLength(3)
    collections.forEach(c => {
      expect(c).toHaveProperty('id')
      expect(c).toHaveProperty('name')
      expect(c).toHaveProperty('image')
    })
  })
})
