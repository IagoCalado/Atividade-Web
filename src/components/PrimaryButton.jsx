export default function PrimaryButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false
}) {
  return (
    <button
      className={`btn btn--${variant}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
