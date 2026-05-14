import { render, screen } from '@testing-library/react'
import FeaturedProducts from '@/components/FeaturedProducts'

describe('FeaturedProducts', () => {
  it('renders section headline', () => {
    render(<FeaturedProducts />)
    expect(screen.getByText('Curated Selection')).toBeInTheDocument()
  })

  it('renders all 4 product names', () => {
    render(<FeaturedProducts />)
    expect(screen.getByText('The Obsidian Chrono')).toBeInTheDocument()
    expect(screen.getByText('The Aureum Classic')).toBeInTheDocument()
    expect(screen.getByText('Nocturne Diver')).toBeInTheDocument()
    expect(screen.getByText('Eclipse Skeleton')).toBeInTheDocument()
  })

  it('renders 4 Add to Cart buttons', () => {
    render(<FeaturedProducts />)
    expect(screen.getAllByText('ADD TO CART')).toHaveLength(4)
  })
})
