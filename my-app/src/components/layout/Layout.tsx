import type React from "react"
import Navbar from "../navbar/navbar"

interface ILayout{
    children : React.ReactNode
}

function Layout({children}:ILayout) {
  return (
    <> 
      <Navbar />
    {children}
    </>
       
    
  )
}

export default Layout