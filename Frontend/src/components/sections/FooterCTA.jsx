import Container from '../common/Container'
import Button from '../ui/Button'

function FooterCTA() {
  return (
    <section className='section footer-cta-section'>
      <Container>
        <div className='footer-cta-card'>
          <div>
            <p className='section-overline'>Ready to launch</p>
            <h2>Start building your finance experience today.</h2>
            <p>
              Move faster with a refined frontend foundation, responsive design system,
              and a polished customer-facing product.
            </p>
          </div>

          <Button text='Start free trial' />
        </div>
      </Container>
    </section>
  )
}

export default FooterCTA
