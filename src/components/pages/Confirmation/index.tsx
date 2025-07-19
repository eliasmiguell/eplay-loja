import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { clear } from '../../../store/Reducers/cart'
import { Container, ConfirmationBox } from './styles'

const Confirmation = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    // Limpa o carrinho quando a página carrega
    dispatch(clear())
  }, [dispatch])

  const generateOrderNumber = () => {
    return Math.random().toString(36).substr(2, 6).toUpperCase()
  }

  return (
    <Container>
      <ConfirmationBox>
        <h2>Muito obrigado</h2>
        <p>
          É com satisfação que informamos que recebemos seu pedido com sucesso!
        </p>

        <div className="order-details">
          <h3>Abaixo estão os detalhes da sua compra:</h3>
          <p>
            <strong>Número do pedido:</strong> {generateOrderNumber()}
          </p>
          <p>
            <strong>Forma de pagamento:</strong> Boleto Bancário
          </p>
        </div>

        <div className="payment-instructions">
          <h3>Instruções de pagamento:</h3>

          <div className="payment-method">
            <h4>Boleto Bancário:</h4>
            <p>
              A confirmação pode levar até 3 dias úteis, devido aos prazos
              estabelecidos pelas instituições financeiras. Portanto, a
              liberação do código de ativação do jogo ocorrerá somente após a
              aprovação do pagamento do boleto.
            </p>
          </div>

          <div className="payment-method">
            <h4>Cartão de Crédito:</h4>
            <p>
              O código de ativação será liberado após a aprovação da transação
              pelo operador do cartão e enviado para o e-mail cadastrado.
            </p>
          </div>
        </div>

        <div className="support-info">
          <p>
            Verifique sua caixa de entrada e pasta de spam para receber nossas
            comunicações. Em caso de dúvidas ou para mais informações, entre em
            contato com nosso suporte ao cliente.
          </p>
        </div>

        <p className="closing">
          Agradecemos por escolher a EPLAY e esperamos que desfrute do seu jogo!
        </p>

        <button onClick={() => navigate('/')} className="back-home">
          Voltar para a página inicial
        </button>
      </ConfirmationBox>
    </Container>
  )
}

export default Confirmation
