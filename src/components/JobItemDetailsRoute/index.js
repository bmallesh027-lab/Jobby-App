import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'
import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'

const statusContstaints = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class JobItemDetailsRoute extends Component {
  state = {
    status: statusContstaints.initial,
    jobdetailsList: {},
    similarJobs: [],
  }

  componentDidMount() {
    this.getJobDetails()
  }

  updateJobsList = jobsList => {
    const skills = jobsList.job_details.skills.map(eachItem => ({
      imageUrl: eachItem.image_url,
      name: eachItem.name,
    }))

    const lifeAtCompany = {
      description: jobsList.job_details.life_at_company.description,
      imageUrl: jobsList.job_details.life_at_company.image_url,
    }

    const jobDetailsObject = {
      companyLogoUrl: jobsList.job_details.company_logo_url,
      companyWebsiteUrl: jobsList.job_details.company_website_url,
      employmentType: jobsList.job_details.employment_type,
      jobDescription: jobsList.job_details.job_description,
      id: jobsList.job_details.id,
      location: jobsList.job_details.location,
      packagePerAnnum: jobsList.job_details.package_per_annum,
      rating: jobsList.job_details.rating,
      skills,
      lifeAtCompany,
      title: jobsList.job_details.title,
    }

    const similarJobs = jobsList.similar_jobs.map(eachItem => ({
      companyLogoUrl: eachItem.company_logo_url,
      employmentType: eachItem.employment_type,
      jobDescription: eachItem.job_description,
      id: eachItem.id,
      location: eachItem.location,
      rating: eachItem.rating,
      title: eachItem.title,
    }))

    this.setState({
      status: statusContstaints.success,
      jobdetailsList: jobDetailsObject,
      similarJobs,
    })
  }

  getJobDetails = async () => {
    this.setState({status: statusContstaints.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const url = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      this.updateJobsList(data)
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
    const {jobdetailsList, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      skills,
      lifeAtCompany,
    } = jobdetailsList
    return (
      <div className="job-item-bg-container">
        <div className="job-details-list-item-container">
          <div className="job-title-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo-job"
            />
            <div className="job-title-card">
              <h1 className="job-title-heading">{title}</h1>
              <div className="rating-card">
                <span>*</span>
                <p className="job-rating">{rating}</p>
              </div>
            </div>
          </div>
          <div className="job-loaction-package-container">
            <div className="location-card">
              <p className="location-descriotion">{location}</p>
              <p className="job-type-descriotion">{employmentType}</p>
            </div>
            <p className="package-descriotion">{packagePerAnnum}</p>
          </div>
          <hr className="horzantal-line-job-details" />
          <div className="job-loaction-package-container">
            <h1 className="jobDescription-heading">Description</h1>
            <a href={companyWebsiteUrl}>Visit</a>
          </div>
          <p className="jobDescription">{jobDescription}</p>
          <h1 className="skills-heading">Skills</h1>
          <ul className="skills-list-container">
            {skills.map(eachItem => (
              <li className="each-skill-item" key={eachItem.name}>
                <img
                  src={eachItem.imageUrl}
                  alt={eachItem.name}
                  className="skill-image"
                />
                <p className="skill-name">{eachItem.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="skills-heading">Life at Company</h1>
          <div className="lifeAtCompany-container">
            <h1 className="skills-heading">{lifeAtCompany.description}</h1>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-at-company-logo-job"
            />
          </div>
        </div>
        <h1 className="similarJobs-main-heading">Similar Jobs</h1>
        <ul className="similarJobs-list-container">
          {similarJobs.map(eachItem => (
            <SimilarJobItem key={eachItem.id} similarJobItem={eachItem} />
          ))}
        </ul>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="profile-failure-button"
        onClick={this.getJobDetails}
      >
        Retry
      </button>
    </div>
  )

  getJobDetailsList = () => {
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
    return (
      <div className="job-details-container">
        <Header />
        <div className="JobDetails-card">{this.getJobDetailsList()}</div>
      </div>
    )
  }
}
export default JobItemDetailsRoute
