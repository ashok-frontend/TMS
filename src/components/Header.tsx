function Header() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="/" aria-label="Elsewhere home">
        <span className="site-header__brand-mark" aria-hidden="true">
          e
        </span>
        elsewhere
      </a>
      <nav className="site-header__nav" aria-label="Main navigation">
        <a href="#destination-spotlight">Our kind of travel</a>
        <span className="site-header__nav-note">
          <span aria-hidden="true">✳</span> Made for the curious
        </span>
      </nav>
      <a className="site-header__cta" href="#destination-spotlight">
        Find your escape <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}

export default Header
