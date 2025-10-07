import React from 'react'
import Container from '../../Layouts/Container'
import logo1 from '../../assets/logo1.png'
import logo2 from '../../assets/logo2.png'
import logo3 from '../../assets/logo3.png'
import logo4 from '../../assets/logo4.png'
import logo5 from '../../assets/logo5.png'
import logo6 from '../../assets/logo6.png'
import logo7 from '../../assets/logo7.png'
const Our = () => {
  return (
    <div>
        <Container>
             <div>
          <div className="text-center">
            <h2 className="text-[36px] text-[#4D4D4D] font-semibold">Our Clients</h2>
            <p className="text-[#717171]">We have been working with some Fortune 500+ clients</p>
          </div>

          <div className="flex justify-between mt-[40px]">
            <img src={logo1} alt="" />
            <img src={logo2} alt="" />
            <img src={logo3} alt="" />
            <img src={logo4} alt="" />
            <img src={logo5} alt="" />
            <img src={logo6} alt="" />
            <img src={logo7} alt="" />
          </div>
        </div>
        </Container>
    </div>
  )
}

export default Our