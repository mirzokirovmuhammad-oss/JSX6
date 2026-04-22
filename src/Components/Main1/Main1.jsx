// Main1.jsx
import './Main1.css'

function Main1({ image, text1, text2 }) { 
    return (
        <div className="Main1__ota">
            <div className='Main1__box'>
                <h1 className='Main1__text1'>{text1}</h1> 
                <p className='Main1__text2'>{text2}</p>
           
                <div className='Main1__box2'>
                    <button className='Main1__btn'>Order Now</button>
                    <p>Watch Video</p>
                </div>
            </div>

            <img className='Main1__img' src={image} alt="" />
        </div>
    )
}
export default Main1