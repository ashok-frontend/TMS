import Icon from './Icon'

function Header() {
  return (
    <header className="topbar d-flex align-items-center justify-content-between">
      <label className="search-box">
        <Icon name="search" />
        <input
          className="form-control"
          type="search"
          aria-label="Search dashboard"
          placeholder="Search..."
        />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions d-flex align-items-center gap-2">
        <button className="topbar-button" type="button" aria-label="Apps">
          <Icon name="grid" />
        </button>
        <button
          className="topbar-button notification-button"
          type="button"
          aria-label="Notifications, 4 unread"
        >
          <Icon name="bell" />
          <span className="notification-dot" aria-hidden="true" />
        </button>
        <span className="topbar-divider" aria-hidden="true" />
        <button className="profile-button" type="button" aria-label="Open profile">
          <span className="profile-avatar">JD</span>
          <span className="profile-name">Jordan Davis</span>
        </button>
      </div>
    </header>
  )
}

export default Header
