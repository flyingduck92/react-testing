import { render, screen, within } from '@testing-library/react'
import UserList from './UserList'

function renderComponent() {
  const users = [
    { name: 'jane', email: 'jane@gmail.com' },
    { name: 'sam', email: 'sam@gmail.com' },
  ]

  /* render component */
  render(<UserList users={users} />)

  return { users }
}

test('render one row per user', async () => {
  const users = [
    { name: 'jane', email: 'jane@gmail.com' },
    { name: 'sam', email: 'sam@gmail.com' },
  ]
  render(<UserList users={users} />)

  /* render component */
  // const { container } = render(<UserList users={users} />)

  // screen.logTestingPlaygroundURL()

  /* find all rows in the table  */
  // const rows = screen.getAllByRole('row')
  const rows = within(screen.getByTestId('users')).getAllByRole('row')

  // eslint-disable-next-line
  // const rows = container.querySelectorAll('tbody tr')

  /* assertion: correct number of rows in the table */
  expect(rows).toHaveLength(2)
})

test('render the email and name of each user', async () => {
  const { users } = renderComponent()

  // screen.logTestingPlaygroundURL()

  for (let user of users) {
    const name = screen.getByRole('cell', { name: user.name })
    const email = screen.getByRole('cell', { name: user.email })

    expect(name).toBeInTheDocument()
    expect(email).toBeInTheDocument()
  }
})
