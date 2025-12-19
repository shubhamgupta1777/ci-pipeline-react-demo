import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

test('renders Vite + React text', () => {
  render(<App />)
  const text = screen.getByText(/Vite \+ React/i)
  expect(text).toBeInTheDocument()
})



test('increments counter', async () => {
  render(<App />)
  const button = screen.getByRole('button')
  await userEvent.click(button)
  expect(screen.getByText('count is 1')).toBeInTheDocument()
})
