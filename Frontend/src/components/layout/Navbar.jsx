import { useState } from 'react'
import { navLinks } from '../../constants'
import Container from '../common/Container'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className='site-header'>
      <Container>
        <nav className='navbar'>
          <a className='brand' href='#home'>N7</a>

          <div className={`nav-links ${isOpen ? 'visible' : ''}`}>
            {navLinks.map((item) => (
              <a key={item.id} href={item.path} onClick={() => setIsOpen(false)}>
                {item.title}
              </a>
            ))}
          </div>

          <button
            className='nav-toggle'
            type='button'
            onClick={() => setIsOpen((value) => !value)}
            aria-label='Toggle menu'
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </Container>
    </header>
  )
}

export default Navbar