import { render, screen } from '@testing-library/react'
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders the brand name', () => {
    render(<Footer />)
    expect(screen.getByText('AURELINE')).toBeInTheDocument()
  })

  it('renders all footer links', () => {
    render(<Footer />)
    expect(screen.getByText('COLLECTIONS')).toBeInTheDocument()
    expect(screen.getByText('COMPANY')).toBeInTheDocument()
    expect(screen.getByText('SUPPORT')).toBeInTheDocument()
    expect(screen.getByText('PRIVACY')).toBeInTheDocument()
    expect(screen.getByText('PRESS')).toBeInTheDocument()
  })
})
