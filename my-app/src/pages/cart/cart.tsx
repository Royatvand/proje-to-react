

import Button from '../../components/button/button';
import { useShoppingCartContext } from '../../context/ShoppingCartContext';

import Container from './../../components/container/container';



function Cart() {

  const {  cartitems } = useShoppingCartContext();
    
  return (
    <div>
      <Container>
        <div>
          <div>
            <Cartitem />
            <Cartitem />
            <Cartitem />
            <Cartitem />
          </div>

          <div className='bg-gray-600 p-6'>
            <p className='text-right'>قیمت کل : 3000</p>
            <p className='text-right'>تخفیف کل : 4344</p>
            <p className='text-right'>قیمت نهایی کل : 4,444</p>
          </div>

          <Button variant='success' className='mt-2'>
            ثبت سفارش
          </Button>
        </div>
      </Container>
    </div>
  )
}

export default Cart;
