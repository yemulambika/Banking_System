import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

function Testimonials() {
  const testimonials = [
    {
      quote:
        'N7 helped us reduce manual reconciliation by 70%. The dashboard is clear and our finance team actually enjoys using it.',
      author: 'Elena Martinez, Head of Operations',
    },
    {
      quote:
        'The mobile experience is smooth and fast. Customers love how easy it is to move money and check balances.',
      author: 'David Clarke, Product Lead',
    },
    {
      quote:
        'Our approval workflows are now fully automated. We ship updates faster and keep compliance visible.',
      author: 'Priya Singh, VP Finance',
    },
  ]

  return (
    <section className='section testimonials-section'>
      <Container>
        <SectionTitle
          title='Trusted by teams building the future of finance'
          subtitle='Real stories from companies using N7 for better banking operations.'
        />

        <div className='testimonials-grid'>
          {testimonials.map((item) => (
            <div key={item.author} className='testimonial-card'>
              <p>{item.quote}</p>
              <strong>{item.author}</strong>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials