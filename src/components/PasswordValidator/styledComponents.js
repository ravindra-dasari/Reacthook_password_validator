import styled from 'styled-components'

export const Appcontainer = styled.div`
  background-color: #24263c;
  height: 100vh;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items:center;
`

export const Subcontainer = styled.div`
  background-color: #383a4e;
  border-radius: 8px;
  text-align: center;
  padding:20px;
`

export const Heading = styled.h1`
  font-weight: bold;
  color: #ffffff;
  font-family: Roboto;
  font-size: 24px;
`

export const Subheading = styled.p`
  color: #f8fafc;
  font-family: Roboto;
`

export const Password = styled.input`
  background-color:#edeeff;
  border: none;
`

export const Err = styled.p`
  color:#ef4444;
  font-family: Roboto;
  font-size:12px;
`
