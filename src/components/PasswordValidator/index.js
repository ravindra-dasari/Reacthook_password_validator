import {useState} from 'react'
import {
  Appcontainer,
  Subcontainer,
  Heading,
  Subheading,
  Password,
  Err,
} from './styledComponents'

function PasswordValidator() {
  const [isvalid, setvalid] = useState('')

  const onChangepass = e => {
    setvalid(e.target.value)
  }

  const check = isvalid.length >= 8

  return (
    <Appcontainer>
      <Subcontainer>
        <Heading>Password Validator</Heading>
        <Subheading> Check how strong and secure is your password</Subheading>
        <Password type="password" onChange={onChangepass} value={isvalid} />
        <Err>
          {!check && isvalid.length >= 0
            ? 'Your password must be at least 8 characters'
            : ' '}
        </Err>
      </Subcontainer>
    </Appcontainer>
  )
}

export default PasswordValidator
