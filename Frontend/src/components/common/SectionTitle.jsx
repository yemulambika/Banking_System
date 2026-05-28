function SectionTitle({ title, subtitle }) {
  return (
    <div className='section-title'>
      <p className='section-overline'>Featured product</p>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

export default SectionTitle
