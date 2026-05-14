import { render, screen } from '@testing-library/react'
import TopNav from '@/components/TopNav'

describe('TopNav', () => {
  it('renders the brand name', () => {
    render(<TopNav />)
    expect(screen.getByText('AURELINE')).toBeInTheDocument()
  })

  it('renders all primary nav links', () => {
    render(<TopNav />)
    expect(screen.getByText('MEN')).toBeInTheDocument()
    expect(screen.getByText('WOMEN')).toBeInTheDocument()
    expect(screen.getByText('LIMITED EDITION')).toBeInTheDocument()
    expect(screen.getByText('ABOUT')).toBeInTheDocument()
    expect(screen.getByText('CONTACT')).toBeInTheDocument()
  })
})
