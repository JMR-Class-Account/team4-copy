import { Button, Group } from '@mantine/core'
import { NavLink } from 'react-router'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Competitions', to: '/competitions' },
  { label: 'Login', to: '/login' },
]

function Navbar() {
  return (
    <Group p="md" gap="xs" style={{ borderBottom: '1px solid #dee2e6' }}>
      {links.map((link) => (
        <Button
          key={link.to}
          component={NavLink}
          to={link.to}
          variant="subtle"
        >
          {link.label}
        </Button>
      ))}
    </Group>
  )
}

export default Navbar
