import React from 'react'
import lovepic from '../assets/LovePic.jpg'
import "./UserCard.css"
const UserCard = () => {
  return (
    <div className='user-container'> 
    <p id="user-title">Love Babbar</p>
    <img id="user-img" src={lovepic} alt="love" />
    <p id="user-description">Description of Love Babbar</p>

    </div>
  )
}

export default UserCard