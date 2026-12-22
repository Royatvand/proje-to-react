import React, { useState, type ReactEventHandler } from 'react'
import Container from './../../components/container/container';
import { useShoppingCartContext } from '../../context/ShoppingCartContext';

function login() {

    const {handelLogin}= useShoppingCartContext()
USEstate [user , setUser ] = useState({
    username :""
    password: ""
})
const handelchange =  (e:ReactEventHandler<htmlinput element>)=>{
 const {name,value} = e.teggert
setuser({
    ..user,
    [name] :value
})

}

  return (
    <div>
        <Container>
            <div className='bg-slate-300 p-12 rpunded'>
                <input onChange={handelchange} type="text" placeholder="username" name='username'   value={user.username}/>
                <input onChange={handelchange} type="password" placeholder='password' name='password' value{user.password}/>
                <Button  onclick={(userInfo.username. user.password)handelLogin}>Login</Button>
            </div>
        </Container>
    </div>
  )
}

export default login