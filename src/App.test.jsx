import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('increments the counter', () => {
    render(<App />)

    const button = screen.getByRole('button', { name: 'Count is 0' })
    fireEvent.click(button)

    expect(button).toHaveTextContent('Count is 10')
  })
})

