import { useState } from 'react'
import { ListItemIcon, Menu, MenuItem } from '@mui/material'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import Icon from './Icon'
import { useAuth } from '../userRoleManagement/AuthContext'

interface HeaderProps {
  sidebarExpanded: boolean
  onToggleSidebar: () => void
}

function Header({ sidebarExpanded, onToggleSidebar }: HeaderProps) {
  const { user, logout } = useAuth()
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null)
  const profileMenuOpen = Boolean(profileAnchor)

  const signOut = () => {
    setProfileAnchor(null)
    logout()
  }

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
        <button
          className="profile-button"
          type="button"
          aria-label="Open user menu"
          aria-haspopup="menu"
          aria-expanded={profileMenuOpen}
          aria-controls={profileMenuOpen ? 'profile-menu' : undefined}
          onClick={(event) => setProfileAnchor(event.currentTarget)}
        >
          <span className="profile-avatar">{user?.username.slice(0, 2).toUpperCase()}</span>
          <span className="profile-name">{user?.username}</span>
          <KeyboardArrowDownRoundedIcon className="profile-chevron" />
        </button>
        <Menu
          id="profile-menu"
          anchorEl={profileAnchor}
          open={profileMenuOpen}
          onClose={() => setProfileAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { className: 'profile-menu-paper' } }}
        >
          <MenuItem onClick={signOut}>
            <ListItemIcon><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
            Sign out
          </MenuItem>
        </Menu>
      </div>
    </header>
  )
}

export default Header
