import { render, screen } from '@testing-library/react'
import LegacySection from '@/components/LegacySection'

describe('LegacySection', () => {
  it('renders the founding year', () => {
    render(<LegacySection />)
    expect(screen.getByText('Est. 1974')).toBeInTheDocument()
  })

  it('renders the section headline', () => {
    render(<LegacySection />)
    expect(screen.getByText('The Art of Heritage')).toBeInTheDocument()
  })

  it('renders the philosophy link', () => {
    render(<LegacySection />)
    expect(screen.getByText(/Our Philosophy/i)).toBeInTheDocument()
  })
})
