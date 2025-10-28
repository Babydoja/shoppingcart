import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

const initialOptions = {
  "client-id": "AaTwg6E230uHG24EqYQU_xdmO1KNUYqPcVNnqz4W5_TFcmDPvXlmgp4q2gOJly16NOpZZ0i8tiJ3ruP2", // from PayPal developer dashboard
  currency: "USD",
  intent: "capture",
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PayPalScriptProvider options={initialOptions}>
    <App />
    </PayPalScriptProvider>
  </StrictMode>,
)
