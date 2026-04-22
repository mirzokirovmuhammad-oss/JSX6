import './App.css'
import Nav from './Components/Nav/Nav'
import Main1 from './Components/Main1/Main1'
import Main2 from './Components/Main2/Main2'
import Main3 from './Components/Main3/Main3'
import Main4 from './Components/Main4/Main4'
import Main5 from './Components/Main5/Main5'
import Footer1 from './Components/Footer1/Footer1'
import Footer2 from './Components/Footer2/Footer2'

import logo from './assets/logo.svg'
import logo2 from './assets/logo2.svg'
import logo3 from './assets/logo3.svg'
import burger from './assets/burger.svg'
import img5 from './assets/img5.svg'
import ice from './assets/ice.svg'
import logo4 from './assets/logo4.svg'
import salad from './assets/salad.svg'
import salad2 from './assets/salad2.svg'
import salad3 from './assets/salad3.svg'
import logo7 from './assets/logo7.svg'
import logo8 from './assets/logo8.svg'
import logo9 from './assets/logo9.svg'
import logo10 from './assets/logo9.svg'
import logo11 from './assets/logo11.svg'
import logo13 from './assets/logo13.svg'
import logo14 from './assets/logo14.svg'
import logo15 from './assets/logo15.svg'
import logo17 from './assets/logo17.svg'
import logo18 from './assets/logo18.svg'
import logo19 from './assets/logo19.svg'
import logo20 from './assets/logo20.svg'




function App() {
    const navData = {
        imge: logo,
        home: "Home",
        menu: "Menu",
        services: "Services",
        offers: "Offers",
        imge2: logo2,
    }

    const mainData = {
        dive: 'Dive into Delights Of Delectable Food',
        where: 'Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship',
        imge3: logo3
    }

    const main2Header = {
        nam: 'Customer Favorites',
        popular: 'Popular Categories'
    }

    const dish1 = {
        img: burger,
        nom: 'Main Dish',
        son: '(86 dishes)'
    }

    const dish2 = {
        img: img5,
        nom: 'Break Fast',
        son: '(12 break fast)'
    }

    const dish3 = {
        img: ice,
        nom: 'Dessert',
        son: '(48 dessert)'
    }

    const dish4 = {
        img: logo4,
        nom: 'Browse All',
        son: '(255 Items)'
    }

    const dish5 = {
        ten: 'Special Dishes',
        pen: 'Standout Dishes From Our Menu',
        img: salad,
        nom: 'Fattoush salad',
        gap: 'Description of the item',
        son: '$24.00'
    }

    const dish6 = {
        img: salad2,
        nom: 'Vegetable salad',
        gap: 'Description of the item',
        son: '$26.00'
    }

    const dish7 = {
        img: salad3,
        nom: 'Egg vegi salad',
        gap: 'Description of the item',
        son: '$23.00'
    }


    const dish8 = {
        imgMain: logo7,
        ten: 'Testimonials',
        pen: 'What Our Customers Say About Us',
        gap: 'I had the pleasure of dining at Foodi last night, and Im still raving about the experience! The attention to detail in presentation and service was impeccable',
        imgUser1: logo8,
        imgUser2: logo9,
        imgUser3: logo10,
        internet: 'Customer Feedback',
        bal: '(18.6k Reviews)'
    }


    const dish9 = {
        ten: 'Our Story & Services',
        pen: 'Our Culinary Journey And Services',
        gap: 'Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality.',

        img1: logo11,
        kosa: 'Catering',
        nom8: 'Delight your guests with our flavors and  presentation',

        img2: logo13,
        time: 'Fast delivery',
        nom9: 'We deliver your order promptly to your door',

        img3: logo14,
        shop: 'Online Ordering',
        nom10: 'Explore menu & order with ease using our Online Ordering ',

        img4: logo15,
        gift: 'Gift Cards',
        nom11: 'Give the gift of exceptional dining with Foodi Gift Cards'
    }


    const dish10 = {
        img: logo17,
        matn: 'Savor the artistry where every dish is a culinary masterpiece',

        useful: 'Useful links',
        about: 'About us',
        city: 'Events',
        blogs: 'Blogs',
        faq: 'FAQ',

        menu: 'Main Menu',
        home: 'Home',
        ish: 'Offers',
        reja: 'Menus',
        reservation: 'Reservation',

        contact: 'Contact Us',
        gmail: 'example@email.com',
        raqam: '+64 958 248 966',
        social: 'Social media'

    }

    const dish11 = {
        img1: logo18,
        img2: logo19,
        img3: logo20,

        silka: 'Copyright       2023 Dscode | All rights reserved'
    }

    return (
        <div>
            <Nav
                image={navData.imge}
                home={navData.home}
                menu={navData.menu}
                services={navData.services}
                offers={navData.offers}
                imge2={navData.imge2}
            />

            <Main1
                image={mainData.imge3}
                text1={mainData.dive}
                text2={mainData.where}
            />

            <Main2
                nam={main2Header.nam}
                popular={main2Header.popular}
                image1={dish1.img}
                nom1={dish1.nom}
                son1={dish1.son}
                image2={dish2.img}
                nom2={dish2.nom}
                son2={dish2.son}
                image3={dish3.img}
                nom3={dish3.nom}
                son3={dish3.son}
                image4={dish4.img}
                nom4={dish4.nom}
                son4={dish4.son}
            />

            <Main3
                ten={dish5.ten}
                pen={dish5.pen}
                image5={dish5.img}
                nom5={dish5.nom}
                gap={dish5.gap}
                son5={dish5.son}
                image6={dish6.img}
                nom6={dish6.nom}
                gap2={dish6.gap}
                son6={dish6.son}
                image7={dish7.img}
                nom7={dish7.nom}
                gap3={dish7.gap}
                son7={dish7.son}
            />

            <Main4
                image8={dish8.imgMain}
                ten2={dish8.ten}
                pen2={dish8.pen}
                gap4={dish8.gap}
                image9={dish8.imgUser1}
                image10={dish8.imgUser2}
                image11={dish8.imgUser3}
                internet={dish8.internet}
                bal={dish8.bal}
            />


            <Main5

                ten3={dish9.ten}
                pen3={dish9.pen}
                gap5={dish9.gap}

                image12={dish9.img1}
                kosa={dish9.kosa}
                nom8={dish9.nom8}

                image13={dish9.img2}
                time={dish9.time}
                nom9={dish9.nom9}

                image14={dish9.img3}
                shop={dish9.shop}
                nom10={dish9.nom10}

                image15={dish9.img4}
                gift={dish9.gift}
                nom11={dish9.nom11}
            />

            <Footer1
                image17={dish10.img}
                matn={dish10.matn}

                useful={dish10.useful}
                about={dish10.about}
                city={dish10.city}
                blogs={dish10.blogs}
                faq={dish10.faq}

                menu={dish10.menu}
                home={dish10.home}
                ish={dish10.ish}
                reja={dish10.reja}
                reservation={dish10.reservation}

                contact={dish10.contact}
                gmail={dish10.gmail}
                raqam={dish10.raqam}
                social={dish10.social}
            />
            <Footer2
            
            image18={dish11.img1}
            image19={dish11.img2}
            image20={dish11.img3}
            silka={dish11.silka}
            
            
            
            
            
            />

        </div>
    )
}

export default App