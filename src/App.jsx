import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './page/Home'

const routes = [
  {
    path: "/",
    element: <Home></Home>
  },
]

function App() {
  return (
    <>
      <Routes>
        {routes.map((route, id) => {
          return (
            <>
              <Route path={route.path} element={route.element} id={id}></Route>
            </>
          )
        })}
      </Routes>
    </>
  )
}

export default App
