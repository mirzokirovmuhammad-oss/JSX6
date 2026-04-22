import './Main4.css'

function Main4({ image8, ten2, pen2, gap4, image9, image10, image11, internet, bal, }) {
    return (
        <div className='Main4__ota'>
            <img className='Main4__img' src={image8} alt="Testimonial main" />

            <div className='Main4__box'>
                <p className='Main4__text'>{ten2}</p>
                <h1 className='Main4__text2'>{pen2}</h1>
                <p className='Main4__text3'>{gap4}</p>

                <div className='Main4__box2'>

                    <div className="Main4__box3">
                        <img className='Main4__img2' src={image9} alt="user1" width="40" />
                        <img className='Main4__img3' src={image10} alt="user2" width="40" />
                        <img className='Main4__img4' src={image11} alt="user3" width="40" />
                        <h4 className='Main4__text4'>{internet}</h4>
                    </div>


                    <div className="Main4__box4">
                        <p>{bal}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Main4