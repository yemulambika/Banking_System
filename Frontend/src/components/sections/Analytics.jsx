import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

const metrics = [
  {
    title: 'Revenue overview',
    value: '$16.9K',
    note: 'up 18% from last month',
  },
  {
    title: 'Customer growth',
    value: '12.4K',
    note: 'active customers this quarter',
  },
  {
    title: 'Conversion rate',
    value: '7.6%',
    note: 'more leads turning into accounts',
  },
]

function Analytics() {
  return (
    <section className='section analytics-section'>
      <Container>
        <SectionTitle
          title='Insights that scale your business'
          subtitle='A data-first dashboard designed for financial operations and fast decision making.'
        />

        <div className='analytics-grid'>
          {metrics.map((item) => (
            <div key={item.title} className='analytics-card'>
              <h3>{item.title}</h3>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Analytics
