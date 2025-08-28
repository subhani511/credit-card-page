// Write your code here
// src/components/CreditCard/index.js
import {useState} from 'react'
import {
  MainContainer,
  CardContainer,
  Heading,
  CreditCard,
  CardNumber,
  CardName,
  FormContainer,
  PaymentHeading,
  Input,
} from './styledComponents'

const CreditCardComponent = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')

  return (
    <MainContainer>
      <CardContainer>
        <Heading>CREDIT CARD</Heading>
        <CreditCard data-testid="creditCard">
          <CardNumber>{cardNumber}</CardNumber>
          <CardName>
            {cardName ? cardName.toUpperCase() : 'CARDHOLDER NAME'}
          </CardName>
        </CreditCard>
      </CardContainer>

      <FormContainer>
        <PaymentHeading>Payment Method</PaymentHeading>
        <Input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={e => setCardNumber(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Cardholder Name"
          value={cardName}
          onChange={e => setCardName(e.target.value)}
        />
      </FormContainer>
    </MainContainer>
  )
}

export default CreditCardComponent
