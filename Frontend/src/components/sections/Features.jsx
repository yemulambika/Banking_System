import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'
import Card from '../ui/Card'

function Features() {
  const features = [
    {
      title: 'Instant account monitoring',
      description: 'Track balances, card usage and transfers in one dashboard.',
    },
    {
      title: 'Secure payments',
      description: 'AES-256 encryption and multi-factor protection across every flow.',
    },
    {
      title: 'Smart alerts',
      description: 'Real-time notifications for chargebacks, overdrafts, and approval events.',
    },
  ]

  return (
    <section id='features' className='section features-section'>
      <Container>
        <SectionTitle
          title='Powerful capabilities for modern banking'
          subtitle='A toolkit built to help teams move faster, stay compliant, and keep customers delighted.'
        />

        <div className='features-grid'>
          {features.map((feature) => (
            <Card
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Features