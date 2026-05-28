import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

function About() {
  return (
    <section className='section about-section'>
      <Container>
        <SectionTitle
          title='Designed for next-generation finance teams'
          subtitle='Turn your banking workflows into a secure, delightful customer experience with integrated charts, real-time alerts, and clean automation.'
        />

        <div className='about-grid'>
          <div className='about-copy'>
            <p>
              N7 brings a premium digital banking experience to market with rapid
              onboarding, frictionless payments, and layered security across every
              customer touchpoint.
            </p>

            <ul className='feature-list'>
              <li>Instant account insights and operational dashboards</li>
              <li>Custom alerts for balances, payments, and compliance</li>
              <li>Mobile-first design with adaptive layouts and fluid transitions</li>
            </ul>
          </div>

          <div className='about-panel'>
            <div className='metric-card'>
              <span>Risk score</span>
              <strong>92/100</strong>
            </div>
            <div className='metric-card'>
              <span>Approval rate</span>
              <strong>87%</strong>
            </div>
            <div className='metric-card'>
              <span>Payments processed</span>
              <strong>324K</strong>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
