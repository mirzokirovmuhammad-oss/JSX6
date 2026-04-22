import './Footer1.css'

function Footer1({ image17, matn, useful, about, city, blogs, faq,  menu,home,ish,reja,reservation,  contact,gmail,raqam,social }) {
    return (
        <div className='Footer__ota'>
            <div className='Footer__box'>
                <img src={image17} alt="" />
                <p className='Footer__text'>{matn}</p>
            </div>

            <div className='Footer__box2'>
                <h3>{useful}</h3>
                <p>{about}</p>
                <p>{city}</p>
                <p>{blogs}</p>
                <p>{faq}</p>
            </div>

            <div className='Footer__box3'>
                <h3>{menu}</h3>
                <p>{home}</p>
                <p>{ish}</p>
                <p>{reja}</p>
                <p>{reservation}</p>
            </div>

            <div className='Footer__box4'>
                <h3>{contact}</h3>
                <p>{gmail}</p>
                <p>{raqam}</p>
                <p>{social}</p>
            </div>
        </div>
    )
}

export default Footer1