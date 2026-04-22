import './Main3.css'

function Main3({ ten, pen, image5, nom5, gap, son5, image6, nom6, gap2, son6, image7,nom7, gap3, son7 }) {
    return (
        <div className='Main3__ota'>
            <div className='Main3__box'>
                <p className='Main3__text'>{ten}</p>
                <h1 className='Main3__text2'>{pen}</h1>
            </div>

            <div className='Main3__ota2'>

                <div className='Main3__box2'>
                    <img src={image5} alt={nom5} />
                    <p>{nom5}</p>
                    <p>{gap}</p>
                    <p className='Main3__text3'>{son5}</p>
                </div>

                <div className='Main3__box3'>
                    <img src={image6} alt={nom6} />
                    <p>{nom6}</p>
                    <p>{gap2}</p>
                    <p className='Main3__text4'>{son6}</p>
                </div>

                <div className='Main3__box4'>
                    <img src={image7 } alt={ nom7} />
                    <p>{nom7 }</p>
                    <p>{gap3 }</p>
                    <p className='Main3__text5'>{son7 }</p>
                </div>

            </div>
        </div>
    )
}

export default Main3