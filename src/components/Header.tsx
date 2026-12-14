import Icon from './Icon'

interface HeaderProps {
  sidebarExpanded: boolean
  onToggleSidebar: () => void
}

function Header({ sidebarExpanded, onToggleSidebar }: HeaderProps) {
  return (
    <header className="topbar d-flex align-items-center justify-content-between">
      <div className="topbar-left d-flex align-items-center gap-2">
        <button
          className="topbar-button menu-button"
          type="button"
          aria-label={sidebarExpanded ? 'Collapse navigation' : 'Expand navigation'}
          aria-controls="dashboard-sidebar"
          aria-expanded={sidebarExpanded}
          onClick={onToggleSidebar}
        >
          <Icon name="menu" />
        </button>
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
      </div>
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
        <button className="btn btn-outline-primary" type="button" aria-label="Open profile">
          User Register
        </button>
      </div>
    </header>
  )
}

export default Header
