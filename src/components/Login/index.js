import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', errorMsg: ''}

  onSubmit = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const getDetails = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(getDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})

      const {history} = this.props
      history.replace('/')

      this.setState({errorMsg: ''})
    } else {
      const errorMsg = `*${data.error_msg}`
      this.setState({errorMsg})
    }
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {username, password, errorMsg} = this.state
    return (
      <div className="login-bg-container">
        <div className="login-form-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-image"
          />
          <form onSubmit={this.onSubmit} className="form-card">
            <label htmlFor="username" className="label-className">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              className="input-value"
              value={username}
              onChange={this.onChangeUsername}
            />
            <label htmlFor="password" className="label-className">
              PASSWORD
            </label>
            <input
              type="password"
              id="password"
              className="input-value"
              value={password}
              onChange={this.onChangePassword}
            />
            <button type="submit" className="login-button">
              Login
            </button>
            <p className="errorMsg">{errorMsg}</p>
          </form>
        </div>
      </div>
    )
  }
}
export default Login
