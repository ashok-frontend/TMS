function Header() {
  return (
    <header className="topbar d-flex align-items-center justify-content-between">
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input className="form-control" aria-label="Search" placeholder="Search" />
      </label>
      <div className="topbar-actions d-flex align-items-center gap-3">
        <button className="notification-button" type="button" aria-label="Notifications">
          <span aria-hidden="true">♧</span>
          <b>4</b>
        </button>
        <button className="profile-button" type="button" aria-label="Open profile">
          <span className="profile-avatar">JD</span>
        </button>
      </div>
    </header>
  )
}

export default Header
