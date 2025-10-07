import React from 'react'
import Container from '../../Layouts/Container'
import frame from '../../assets/frame.png' 

const Profile = () => {
  return (
    <div className='py-[48px]'>
      <Container>
        <div className='font-inter flex items-center justify-between gap-10'>
          
          {/* Left Side - Image */}
          <div className='flex justify-start'>
            <img className='w-[400px]' src={frame} alt="Profile Illustration" />
          </div> 
          
          {/* Right Side - Text */}
          <div className='text-left'>
            <h2 className='text-[#4D4D4D] text-[36px] font-semibold w-[601px]'>
             The unseen of spending three years at Pixelgrade
            </h2>
            <p className='text-[#717171] text-[14px] font-normal mt-4 w-[601px]'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
            </p>
            <button className="bg-[#4CAF4F] mt-[32px] py-[10px] px-[20px] rounded-md text-white text-[14px] hover:bg-[#43a047] transition">
              Learn More
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Profile
