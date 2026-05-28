import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

const steps = [
  {
    title: 'Connect accounts',
    description: 'Securely link banking, transaction, and payroll systems in minutes.',
  },
  {
    title: 'Automate approvals',
    description: 'Set custom rules so revenue and transfers move with confidence.',
  },
  {
    title: 'Monitor performance',
    description: 'See live insights across accounts, deposits, and product margins.',
  },
]

function Workflow() {
  return (
    <section className='section workflow-section'>
      <Container>
        <SectionTitle
          title='A workflow built around your teams'
          subtitle='Simple onboarding, automated finance checks, and transparent reporting.'
        />

        <div className='workflow-grid'>
          {steps.map((step, index) => (
            <div key={step.title} className='workflow-step'>
              <div className='workflow-step__index'>{index + 1}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Workflow
