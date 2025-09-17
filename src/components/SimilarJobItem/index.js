import './index.css'

const SimilarJobItem = props => {
  const {similarJobItem} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarJobItem

  return (
    <li className="job-details-list-item">
      <div className="job-details-list-item-container">
        <div className="job-title-container">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="company-logo-job"
          />
          <div className="job-title-card">
            <h1 className="job-title-heading">{title}</h1>
            <div className="rating-card">
              <p className="job-rating">{rating}</p>
            </div>
          </div>
        </div>
        <h1 className="jobDescription-heading">Description</h1>
        <p className="jobDescription">{jobDescription}</p>
        <div className="job-loaction-package-container">
          <div className="location-card">
            <p className="location-descriotion">{location}</p>

            <p className="job-type-descriotion">{employmentType}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
