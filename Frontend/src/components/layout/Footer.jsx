import Container from '../common/Container'

function Footer() {
  return (
    <footer id='footer' className='site-footer'>
      <Container>
        <div className='footer-grid'>
          <div>
            <a className='brand footer-brand' href='#home'>N7</a>
            <p>Delivering modern banking interfaces with performance and polish.</p>
          </div>

          <div className='footer-links'>
            <a href='#features'>Features</a>
            <a href='#pricing'>Pricing</a>
            <a href='#footer'>Contact</a>
          </div>
        </div>

        <div className='footer-copy'>
          © 2026 N7. Built for digital banking teams.
        </div>
      </Container>
    </footer>
  )
}

export default Footer