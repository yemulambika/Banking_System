import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'
import Button from '../ui/Button'

const plans = [
  {
    name: 'Starter',
    price: '$29',
    description: 'For small teams launching modern finance tools.',
    features: ['Unlimited accounts', 'Basic analytics', 'Email support'],
  },
  {
    name: 'Growth',
    price: '$79',
    description: 'Scale your operations with deeper visibility and automation.',
    features: ['Advanced dashboards', 'Automated approvals', 'Priority support'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Custom architecture built for larger finance ecosystems.',
    features: ['Dedicated onboarding', 'SLA-backed support', 'Custom integrations'],
  },
]

function Pricing() {
  return (
    <section id='pricing' className='section pricing-section'>
      <Container>
        <SectionTitle
          title='Transparent pricing, powerful growth'
          subtitle='Choose a plan that fits your product roadmap and customer scale.'
        />

        <div className='pricing-grid'>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}
            >
              <span className='plan-label'>{plan.name}</span>
              <strong className='plan-price'>{plan.price}</strong>
              <p>{plan.description}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Button text={plan.featured ? 'Start Growth' : 'Choose plan'} variant={plan.featured ? 'primary' : 'secondary'} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Pricing
