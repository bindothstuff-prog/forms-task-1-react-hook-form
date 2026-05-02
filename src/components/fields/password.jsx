import { forwardRef } from 'react'

export const Password = forwardRef(({ error, ...props }, ref) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      {error && <div style={{ color: 'red', fontSize: '12px' }}>{error}</div>}

      <input
        type="password"
        placeholder="Пароль"
        ref={ref}
        {...props}
      />
    </div>
  )
})
