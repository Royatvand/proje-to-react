import Button from '../../components/button/button';
import Cartitem from '../../components/cartitem/cartitem';
import { useShoppingCartContext } from '../../context/ShoppingCartContext';
import Container from './../../components/container/container';

function Cart() {
  const {cartItems} = useShoppingCartContext();
  return (
    <div>
      <Container>
        <div>
          <div>
            {
            Cartitem.map(item=>(
              <Cartitem {...item} />
            ))
            } 
            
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
