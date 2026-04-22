import './Main5.css'

function Main5({
    ten3, pen3, gap5,
    image12, kosa, nom8,
    image13, time, nom9,
    image14, shop, nom10,
    image15, gift, nom11
}) {
    return (
        <div className='Main5__ota'>

            <div className='Main5__box'>
                <p className='Main5__text'>{ten3}</p>
                <h1 className='Main5__text2'>{pen3}</h1>
                <p className='Main5__text3'>{gap5}</p>
                <button className='Main5__btn'>Explore</button>
            </div>
        <div className='Main5__ota2'>
            <div className='Main5__box2'>
                <img src={image12} alt="" />
                <h3 className='Main5__text4'>{kosa}</h3>
                <p>{nom8}</p>
            </div>
            <div className='Main5__box3'>
                <img src={image13} alt="" />
                <h3 className='Main5__text5'>{time}</h3>
                <p>{nom9}</p>
            </div>


            <div className='Main5__box4'>
                <img src={image14} alt="" />
                <h3 className='Main5__text5'>{shop}</h3>
                <p>{nom10}</p>
            </div>

            <div className='Main5__box5'>
                <img src={image15} alt="" />
                <h3 className='Main5__text5'>{gift}</h3>
                <p>{nom11}</p>
            </div>

        </div>
        </div>
    )
}

export default Main5