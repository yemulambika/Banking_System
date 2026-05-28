function Button({ text, variant = 'primary', href, className = '', onClick }) {
  const classes = `button ${variant === 'secondary' ? 'button-secondary' : 'button-primary'} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={classes}>
        {text}
      </a>
    )
  }

  return (
    <button type='button' className={classes} onClick={onClick}>
      {text}
    </button>
  )
}

export default Button