import './Footer2.css'

function Footer2({ image18, image19, image20, silka }) {
    return (
        <div className='Footer2__ota'>
            <div className='Footer2__box'>
                <img src={image18} alt="" />
                <img src={image19} alt="" />
                <img src={image20} alt="" />
            </div>
            <h3 className='Footer2__text'>{silka}</h3>
        </div>
    )
}

export default Footer2