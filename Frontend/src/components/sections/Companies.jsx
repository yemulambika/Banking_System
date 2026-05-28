import Container from '../common/Container'

const companies = ['Visa', 'Mastercard', 'Stripe', 'PayPal', 'Coinbase']

function Companies() {
  return (
    <section className='section companies-section'>
      <Container>
        <div className='companies-grid'>
          {companies.map((company) => (
            <div key={company} className='company-pill'>
              {company}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Companies
