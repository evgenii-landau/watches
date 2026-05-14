import { render, screen } from '@testing-library/react'
import CollectionsSection from '@/components/CollectionsSection'

describe('CollectionsSection', () => {
  it('renders all three collection names', () => {
    render(<CollectionsSection />)
    expect(screen.getByText('MEN')).toBeInTheDocument()
    expect(screen.getByText('WOMEN')).toBeInTheDocument()
    expect(screen.getByText('LIMITED EDITION')).toBeInTheDocument()
  })

  it('renders the Exclusive badge on the limited collection', () => {
    render(<CollectionsSection />)
    expect(screen.getByText('Exclusive')).toBeInTheDocument()
  })
})
