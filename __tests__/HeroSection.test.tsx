import { render, screen } from '@testing-library/react'
import HeroSection from '@/components/HeroSection'

describe('HeroSection', () => {
  it('renders the hero headline', () => {
    render(<HeroSection />)
    expect(screen.getByText('Timeless Precision')).toBeInTheDocument()
  })

  it('renders the Shop Now CTA', () => {
    render(<HeroSection />)
    expect(screen.getByText('Shop Now')).toBeInTheDocument()
  })
})
