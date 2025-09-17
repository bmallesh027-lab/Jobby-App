import {TiStarFullOutline} from 'react-icons/ti'
import {BsBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const JobItem = props => {
  const {jobItem} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
    id,
  } = jobItem

  return (
    <li className="job-details-list-item">
      <Link to={`/jobs/${id}`} className="job-link">
        <div className="job-title-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo-job"
          />
          <div className="job-title-card">
            <h1 className="job-title-heading">{title}</h1>
            <div className="rating-card">
              <TiStarFullOutline className="rating-star" />
              <p className="job-rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="job-loaction-package-container">
          <div className="location-empType-card">
            <div className="location-card">
              <p className="location-descriotion">Location: {location}</p>
            </div>
            <div className="empType-card">
              <BsBriefcaseFill className="empType-symbol" />
              <p className="job-type-descriotion">{employmentType}</p>
            </div>
          </div>
          <p className="package-descriotion">{packagePerAnnum}</p>
        </div>
        <hr className="horzantal-line-job-details" />
        <h1 className="jobDescription-heading">Description</h1>
        <p className="jobDescription">{jobDescription}</p>
      </Link>
    </li>
  )
}

export default JobItem
