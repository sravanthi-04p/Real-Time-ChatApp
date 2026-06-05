import {useState} from 'react'
import './index.css'

const COLORS = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a']

const userList = ["Alan", "Bob", "Carol", "Dean", "Elin"]

const Sidebar = () => {
  const [search, setSearch] = useState('')
  const filteredUsers = userList.filter(user =>
  user.toLowerCase().includes(search.toLowerCase())
)
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Members</h2>
        <span className="member-count">{userList.length}</span>
      </div>
      <input
  type="search"
  placeholder="Search members..."
  className="search-input"
  value={search}
  onChange={e => setSearch(e.target.value)}
/>
      <ul className="member-list">
        {filteredUsers.map((user, index) => (
          <li key={user} className="member-item">
            <div 
              className="member-avatar"
              style={{background: COLORS[index % COLORS.length]}}
            >
              {user[0]}
            </div>
            <div className="member-info">
              <span className="member-name">{user}</span>
              <span className="member-status">🟢 online</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar