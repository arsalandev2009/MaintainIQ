import React from "react";
// import QRCode from "react-qr-code";
import './App.css'
import {BrowserRouter,Routes,Route } from "react-router-dom";
import { Home, NotFound, ReportIssue } from "./screens/screen";

function App(){
  return(
<>
{/* <QRCode value='https://www.facebook.com/'/> */}
<BrowserRouter>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/reportissue' element={<ReportIssue/>}/>
<Route path='*' element={<NotFound/>}/>

</Routes>
</BrowserRouter>
</>
  )
}
export default App