import React from "react";
// import QRCode from "react-qr-code";

import {BrowserRouter,Routes,Route } from "react-router-dom";
import { Home } from "./screens/screen";

function App(){
  return(
<>
{/* <QRCode value='https://www.facebook.com/'/> */}
<BrowserRouter>
<Routes>
<Route path='/' element={<Home/>}/>

</Routes>
</BrowserRouter>
</>
  )
}
export default App