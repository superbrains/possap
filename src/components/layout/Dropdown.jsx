import { Link } from 'react-router-dom'

export function Dropdown({ items, onClose }) {
  return (
    <div className="dropdown-panel">
      {items.map((item, i) => (
        <Link
          key={i}
          to={item.path}
          className="dropdown-item"
          onClick={onClose}
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}
