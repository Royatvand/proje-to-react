import React from 'react'
import Container from './../../components/container/container';
import { useShoppingCartContext } from '../../context/ShoppingCartContext';

function login() {

    const {handelLogin}= useShoppingCartContext()
  return (
    <div>
        <Container>
            <div className='bg-slate-300 p-12 rpunded'>
                <input type="text" placeholder="username" />
                <input type="password" placeholder='password' />
                <Button  onclick={handelLogin}>Login</Button>
            </div>
        </Container>
    </div>
  )
}

export default login