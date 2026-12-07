function HomePage() {
  return (
    <div className="travel-home">
      <section className="hero-banner" aria-labelledby="hero-title">
        <div className="hero-banner__image" aria-hidden="true" />
        <div className="hero-banner__shade" aria-hidden="true" />

        <div className="hero-banner__content">
          <p className="hero-banner__eyebrow">
            <span className="hero-banner__eyebrow-dot" aria-hidden="true" />
            A little further, a lot more wonder
          </p>
          <h1 id="hero-title">
            Find your
            <br />
            <span>somewhere.</span>
          </h1>
          <p className="hero-banner__description">
            Thoughtful trips for curious people. Find the places that make you
            feel a little more alive.
          </p>
          <a className="hero-banner__button" href="#destination-spotlight">
            Explore the collection
            <span aria-hidden="true">↗</span>
          </a>
          <div className="hero-banner__social-proof">
            <div className="hero-banner__avatars" aria-hidden="true">
              <span>J</span>
              <span>M</span>
              <span>A</span>
            </div>
            <p>
              <strong>Loved by 12,000+ travelers</strong>
              <span>and counting</span>
            </p>
          </div>
        </div>

        <a
          className="hero-banner__location"
          href="#destination-spotlight"
          aria-label="Explore the Dolomites, Italy"
        >
          <span className="hero-banner__location-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle
                cx="12"
                cy="10"
                r="2.2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </span>
          <span>
            <strong>Dolomites, Italy</strong>
            <small>Somewhere worth slowing down</small>
          </span>
          <span className="hero-banner__location-arrow" aria-hidden="true">
            ↗
          </span>
        </a>

        <div className="hero-banner__note" aria-hidden="true">
          <span className="hero-banner__note-star">✳</span>
          <span>Go where you feel most you.</span>
        </div>

        <a
          className="hero-banner__scroll"
          href="#destination-spotlight"
          aria-label="Scroll to discover more"
        >
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section
        className="destination-spotlight"
        id="destination-spotlight"
        aria-label="Travel inspiration"
      >
        <p>LESS CHECKLIST, MORE FEELING</p>
        <span>Make room for a different kind of getaway.</span>
        <span className="destination-spotlight__sparkle" aria-hidden="true">
          ✳
        </span>
      </section>
    </div>
  )
}

export default HomePage
