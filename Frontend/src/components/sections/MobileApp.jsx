import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

function MobileApp() {
  return (
    <section className='section mobile-section'>
      <Container>
        <SectionTitle
          title='A mobile experience that feels native'
          subtitle='Your customers can manage transactions, cards, and savings from one beautiful app.'
        />

        <div className='mobile-grid'>
          <div className='phone-card phone-card--primary'>
            <div className='phone-header'>
              <span>Live balance</span>
              <strong>$28,420</strong>
            </div>
            <div className='phone-line' />
            <div className='phone-metrics'>
              <div>
                <strong>+12.4%</strong>
                <span>weekly growth</span>
              </div>
              <div>
                <strong>42</strong>
                <span>card approvals</span>
              </div>
            </div>
          </div>

          <div className='phone-card phone-card--secondary'>
            <div className='phone-header'>
              <span>Recent activity</span>
              <strong>31 Transactions</strong>
            </div>
            <ul className='transaction-list'>
              <li>
                <span>Apple Pay</span>
                <strong>-$42.50</strong>
              </li>
              <li>
                <span>Salary credit</span>
                <strong>+$2,800</strong>
              </li>
              <li>
                <span>Transfer to savings</span>
                <strong>-$520</strong>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default MobileApp
