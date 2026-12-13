import { useState } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {
  const [tx, setTx] = useState(0)

  const slideForward = () => {
    setTx((prev) => (prev > -50 ? prev - 25 : prev))
  }

  const slideBackward = () => {
    setTx((prev) => (prev < 0 ? prev + 25 : prev))
  }

  return (
    <div className='testimonials' id='testimonials'>
      <img src={next_icon} alt="" className="next-btn" onClick={slideForward} />
      <img src={back_icon} alt="" className="back-btn" onClick={slideBackward} />
      <div className="slider">
        <ul style={{ transform: `translateX(${tx}%)` }}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Yeshwanth Krishna</h3>
                  <span>KLU, India</span>
                </div>
              </div>
              <p>Choosing to pursue my degree at KLU was one of the best decisions I&apos;ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Willaim Jackson</h3>
                  <span>KLU, India</span>
                </div>
              </div>
              <p>Choosing to pursue my degree at KLU was one of the best decisions I&apos;ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Emily Willaims</h3>
                  <span>KLU, India</span>
                </div>
              </div>
              <p>Choosing to pursue my degree at KLU was one of the best decisions I&apos;ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>KLU, India</span>
                </div>
              </div>
              <p>Choosing to pursue my degree at KLU was one of the best decisions I&apos;ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials