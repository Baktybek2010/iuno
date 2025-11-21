import React, { use } from 'react'
import "./Wish.scss"
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { deleteWish } from '../../redux/slice/wishSlice';

function WishCard({data}) {
  const dispatch = useDispatch()
  return (
    <div className='wishcard'>
      <div className='wish-image'>
        <img src={data.thumbnail} alt="" />
        <div className='discount'></div>
        <div className='icons'><MdOutlineDeleteOutline onClick={() => dispatch(deleteWish(data.id))} className='delete' /></div>
        <button className='btn'> <FaCartShopping /> add to Card
        </button>
      </div>
      <div className='wish-content'>
      <h3></h3>
      <div className='prices'>
        <p className='new-prices'></p>
        <p className='old-prices'></p>
        </div>
      </div>
    </div>
  )
}

export default WishCard
