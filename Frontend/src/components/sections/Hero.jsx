import Container from '../common/Container'
import Button from '../ui/Button'
import Badge from '../common/Badge'

function Hero() {
  return (
    <section id='home' className='section hero-section'>
      <Container>
        <div className='hero-grid'>
          <div className='hero-copy'>
            <Badge text='Banking Reimagined' />
            <h1>Modern finance systems built for trust, speed, and growth.</h1>
            <p>
              Launch a polished digital banking experience with analytics, mobile-first
              workflows, and conversion-focused interactions.
            </p>

            <div className='hero-actions'>
              <Button text='Get Started' />
              <Button text='See Demo' variant='secondary' href='#pricing' />
            </div>

            <div className='hero-stats'>
              <div>
                <strong>5.2M</strong>
                <span>Transactions secured</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Live account monitoring</span>
              </div>
              <div>
                <strong>99.98%</strong>
                <span>Application uptime</span>
              </div>
            </div>
          </div>

          <div className='hero-panel'>
            <div className='panel-card'>
              <div className='panel-header'>
                <span>Revenue dashboard</span>
                <strong>$1.2M</strong>
              </div>

              <div className='panel-chart'>
                <div className='chart-peak' />
                <div className='chart-bar chart-bar--small' />
                <div className='chart-bar chart-bar--medium' />
                <div className='chart-bar chart-bar--large' />
                <div className='chart-bar chart-bar--medium' />
              </div>

              <div className='panel-foot'>
                <div>
                  <span>Monthly growth</span>
                  <strong>22%</strong>
                </div>
                <div>
                  <span>Active users</span>
                  <strong>54K</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero