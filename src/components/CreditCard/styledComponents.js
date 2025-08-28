// Style your elements here
import styled from 'styled-components'

export const MainContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #ffffff;
`

export const CardContainer = styled.div`
  background-color: #3b4b69;
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: 40px;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: 22px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 30px;
  border-bottom: 3px solid #ffd773;
  padding-bottom: 5px;
`

export const CreditCard = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  border-radius: 12px;
  height: 220px;
  width: 350px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #ffffff;
`

export const CardNumber = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  margin-bottom: 20px;
`

export const CardName = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  text-transform: uppercase;
`

export const FormContainer = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const PaymentHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: bold;
  color: #344e7a;
  margin-bottom: 20px;
`

export const Input = styled.input`
  width: 300px;
  padding: 10px;
  font-size: 14px;
  margin-bottom: 15px;
  border-radius: 6px;
  border: 1px solid #c3cad9;
  outline: none;
  font-family: 'Roboto';
  color: #475569;
  background-color: #ffffff;

  &::placeholder {
    color: #d3d9e0;
  }
`
