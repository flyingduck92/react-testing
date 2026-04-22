import { render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import '@testing-library/jest-dom'
import UserForm from './UserForm'

test('it shows two inputs and a button', () => {
  // render the component
  render(<UserForm />)

  // Manipulate the component or find an element in it
  const inputs = screen.getAllByRole('textbox')
  const button = screen.getByRole('button')

  // Assertion - make sure the component is doing
  // what we expect it to do
  expect(inputs).toHaveLength(2)
  expect(button).toBeInTheDocument()
})

test('It calls onUserAdd when the form is submitted', async () => {
  // not best implementation
  // const argList = []
  // const callback = (...args) => {
  //   argList.push(args)
  // }

  const mock = jest.fn()
  // render the component
  render(<UserForm onUserAdd={mock} />)

  // find the two inputs
  const nameInput = screen.getByRole('textbox', { name: /name/i })
  const emailInput = screen.getByRole('textbox', { name: /email/i })

  // simulate typing in a name
  await user.click(nameInput)
  await user.keyboard('jane')

  // simulate typing in an email
  await user.click(emailInput)
  await user.keyboard('jane@gmail.com')

  // find the button
  const button = screen.getByRole('button')

  // simulate clicking the button
  await user.click(button)

  // not best implementation for assertion
  // expect(argList).toHaveLength(1)
  // expect(argList[0][0]).toEqual({ name: 'jane', email: 'jane@gmail.com' })

  // assertion to make sure 'onUserAdd' gets called with email and name
  expect(mock).toHaveBeenCalled()
  expect(mock).toHaveBeenCalledWith({ name: 'jane', email: 'jane@gmail.com' })
})

test('empties two inputs when form submitted', async () => {
  const mock = jest.fn()
  render(<UserForm onUserAdd={mock} />)

  const nameInput = screen.getByRole('textbox', { name: /name/i })
  const emailInput = screen.getByRole('textbox', { name: /email/i })
  const button = screen.getByRole('button')

  await user.click(nameInput)
  await user.keyboard('jane')
  await user.click(emailInput)
  await user.keyboard('jane@gmail.com')
  await user.click(button)

  expect(nameInput).toHaveValue('')
  expect(emailInput).toHaveValue('')
})
