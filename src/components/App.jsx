import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import smsStore from '../redux/smsStore'
import { Provider } from 'react-redux'

function App() {
  return (
    <>
    <Provider store={smsStore} >
    <Header></Header>
    <Outlet></Outlet>
    </Provider>
  
    </>
  )
}

export default App
