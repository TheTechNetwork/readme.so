import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import RawPreview from '../RawPreview'

describe('<RawPreview />', () => {
  beforeAll(() => {
    jest.useFakeTimers()
  })

  afterAll(() => {
    jest.useRealTimers()
  })

  it('should render', () => {
    const { container } = render(<RawPreview text="test" />)
    expect(container).toBeInTheDocument()
  })

  it('should copy and setCopy when clicking on copy button', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    // Mock the clipboard API, after user-event has put its own in place
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

    render(<RawPreview text="test" />)

    await user.click(screen.getByLabelText('Copy to clipboard'))

    expect(writeText).toHaveBeenCalledWith('test')
    expect(await screen.findByLabelText('Copied')).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(3000)
    })
    expect(screen.getByLabelText('Copy to clipboard')).toBeInTheDocument()
  })
})
