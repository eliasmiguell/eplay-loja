import styled from 'styled-components'
import { cores } from '../../../styles'

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 40px 0;
`

export const ConfirmationBox = styled.div`
  background-color: ${cores.cinza};
  padding: 40px;
  border-radius: 8px;
  max-width: 800px;
  width: 100%;
  margin: 0 20px;

  h2 {
    color: ${cores.branca};
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 16px;
    text-align: center;
  }

  p {
    color: ${cores.branca};
    font-size: 16px;
    line-height: 1.6;
    margin-bottom: 16px;
  }

  .order-details {
    margin: 32px 0;

    h3 {
      color: ${cores.branca};
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 16px;
    }

    p {
      color: ${cores.branca};
      font-size: 16px;
      margin-bottom: 8px;

      strong {
        font-weight: bold;
      }
    }
  }

  .payment-instructions {
    margin: 32px 0;

    h3 {
      color: ${cores.branca};
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 16px;
    }

    .payment-method {
      margin-bottom: 24px;

      h4 {
        color: ${cores.branca};
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      p {
        color: ${cores.branca};
        font-size: 14px;
        line-height: 1.5;
      }
    }
  }

  .support-info {
    margin: 32px 0;

    p {
      color: ${cores.branca};
      font-size: 14px;
      line-height: 1.5;
    }
  }

  .closing {
    color: ${cores.branca};
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin: 32px 0;
  }

  .back-home {
    background-color: ${cores.verde};
    color: ${cores.branca};
    border: none;
    padding: 12px 24px;
    border-radius: 4px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    display: block;
    margin: 0 auto;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: ${cores.verde};
      opacity: 0.8;
    }
  }
`
