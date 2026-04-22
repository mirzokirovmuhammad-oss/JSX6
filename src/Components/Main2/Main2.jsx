import './Main2.css'

function Main2({ nam, popular, image1, nom1, son1, image2, nom2, son2, image3, nom3, son3, image4, nom4, son4}) {
    return (
        <div className="Main2__ota">
            <div className='Main2__box'>
                <p className='Main2__text'>{nam}</p>
                <h1>{popular}</h1>
            </div>

            <div className="Main2__cards_container">

                <div className='Main2__box2'>
                    <img src={image1} alt={nom1} />
                    <p>{nom1}</p>
                    <p>{son1}</p>
                </div>

                <div className='Main2__box3'>
                    <img className='Main2__img' src={image2} alt={nom2} />
                    <p>{nom2}</p>
                    <p>{son2}</p>
                </div>

                <div className='Main2__box4'>
                    <img src={image3} alt={nom3} />
                    <p>{nom3}</p>
                    <p>{son3}</p>
                </div>

                <div className='Main2__box5'>
                    <img src={image4} alt={nom4} />
                    <p>{nom4}</p>
                    <p>{son4}</p>
                </div>

            </div>
        </div>
    )
}

export default Main2