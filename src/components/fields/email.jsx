import { forwardRef } from 'react'

export const Email = forwardRef(({ error, ...props }, ref) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      {error && <div style={{ color: 'red', fontSize: '12px' }}>{error}</div>}

      <input
        type="text"
        placeholder="Email"
        ref={ref}       // Connect the RHF ref
        {...props}      // Spread the onChange, onBlur, and name from RHF
      />
    </div>
  )
})
