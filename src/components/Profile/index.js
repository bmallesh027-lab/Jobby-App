import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import './index.css'

const statusContstaints = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Profile extends Component {
  state = {status: statusContstaints.initial, profileD: {}}

  componentDidMount() {
    this.getProfileDetalis()
  }

  getProfileDetalis = async () => {
    this.setState({status: statusContstaints.inProgress})

    const url = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const updatedProfile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        status: statusContstaints.success,
        profileD: updatedProfile,
      })
    } else {
      this.setState({status: statusContstaints.failure})
    }
  }

  isLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderSuccessView = () => {
    const {profileD} = this.state
    const {name, profileImageUrl, shortBio} = profileD
    return (
      <div className="profile-card">
        <img src={profileImageUrl} alt={name} className="profile-image" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-short-bio">{shortBio}</p>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="profile--failure-card">
      <button
        type="button"
        className="profile-failure-button"
        onClick={this.getProfileDetalis}
      >
        Retry
      </button>
    </div>
  )

  renderProfile = () => {
    const {status} = this.state
    switch (status) {
      case 'IN_PROGRESS':
        return this.isLoading()
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILURE':
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return <>{this.renderProfile()}</>
  }
}

export default Profile
