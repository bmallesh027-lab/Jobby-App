import {IoLogOutOutline} from 'react-icons/io5'
import {TiHome} from 'react-icons/ti'
import {BsBriefcaseFill} from 'react-icons/bs'

import {withRouter, Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <div className="header-container">
      <div className="image-container">
        <Link to="/" className="link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-image"
          />
        </Link>
      </div>
      <div className="button-and-links-container">
        <ul className="link-container">
          <li className="link-item">
            <Link to="/" className="link">
              <p className="home-link">Home</p>
              <TiHome className="home-symbol" />
            </Link>
          </li>
          <li className="link-item">
            <Link to="/jobs" className="link">
              <p className="home-link">Jobs</p>
              <BsBriefcaseFill className="home-symbol" />
            </Link>
          </li>
        </ul>
        <div className="button-container">
          <button
            type="button"
            onClick={onClickLogout}
            className="logout-button"
          >
            Logout
          </button>
          <button
            type="button"
            onClick={onClickLogout}
            className="logout-symbol"
          >
            <IoLogOutOutline className="home-symbol" />
          </button>
        </div>
      </div>
    </div>
  )
}
export default withRouter(Header)
