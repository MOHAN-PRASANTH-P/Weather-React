import { StrictMode } from 'react'
// import { Cart } from './UseStateSample/Cart'
import { createRoot } from 'react-dom/client'
import { AdviceApi } from './UseStateSample/AdviceApi'
// import { RegFrm } from './UseStateSample/RegFrm'
// import './RegFrm.css'
// import './index.css'
// import { UserCard } from './CSS/UserCard'
// import { QRCode } from './QRCode'
// import './QRCode.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <UserCard />  */}
    {/* <QRCode /> */}
    {/* <Cart /> */}
    {/* <RegFrm /> */}
    <AdviceApi />
  </StrictMode>
)
