import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Header from '@/app/components/Header'

describe('Header Component', () => {
  it('renders the header with name', () => {
    render(<Header />)
    expect(screen.getByText('Russell Saint Cyr')).toBeInTheDocument()
  })

  it('links the name to home and includes LinkedIn navigation', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Russell Saint Cyr' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href', 'https://www.linkedin.com/in/russellsaintcyr/'
    )
  })
})
