import './Nav.css'

function Nav({ image, home, menu, services, offers, imge2 }) {
    return (
        <div className="Nav__ota">
            <img src={image} alt="" />
            <div className='Nav__box'>
                <p className='Nav__text'>{home}</p>
                <p>{menu}</p>
                <p>{services}</p>
                <p>{offers}</p>

                <img className='Nav__img' src={imge2} alt="" />
                <button className='Nav__btn'>Contact</button>
   </div>



        </div>
    )
}
export default Nav