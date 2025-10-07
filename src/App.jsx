import { createContext, useContext, useEffect, useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Main from "./components/Main"
import data from './data/data.js'
import { Navigate, Route, Routes } from "react-router-dom"
import Login from "./pages/Login.jsx"
import Error from "./pages/Error.jsx"
import Detail from "./pages/Detail.jsx"
import Admin from "./pages/Admin.jsx"
import RootLayout from "./layout/RootLayout.jsx"
import { DataContextPr } from "./Context/DataContext.jsx"


function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navigate to='/countries' />} />
        <Route path='/' element={<RootLayout/>}>
          <Route path='/countries' element={<Main />} />
          <Route path='/countries/:region' element={<Main/>} />
          <Route path='/login' element={<Login />} />
          <Route path='/details/:ad' element={<Detail  />} />
        </Route>
        <Route path='*' element={<Error />} />
        <Route path='/admin' element={<Admin />} />
      </Routes>
    </>
  )
}

export default App
