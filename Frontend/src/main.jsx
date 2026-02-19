import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {CartProvider} from './context/CartAPI.jsx'
import { Provider } from 'react-redux'
import Store from './Redux/Store/Store.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={Store}>
      <CartProvider>
  <App />
</CartProvider>
    </Provider>
  </StrictMode>,
)
