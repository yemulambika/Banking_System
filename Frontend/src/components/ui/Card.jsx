function Card({ title, description, className = '' }) {
  return (
    <div className={`card ${className}`}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default Card