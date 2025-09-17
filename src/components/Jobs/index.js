import {BsSearch} from 'react-icons/bs'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import './index.css'
import JobItem from '../JobItem'
import Header from '../Header'
import Profile from '../Profile'
import TypeOfEmployeement from '../TypeOfEmployeement'
import SalaryRange from '../SalaryRange'

const statusContstaints = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    search: '',
    status: statusContstaints.initial,
    jobdetailsList: [],
    activeSalaryRangeId: '',
    typesOfEmployementList: [],
  }

  componentDidMount() {
    this.getJobDetails()
  }

  updateJobsList = jobsList => {
    const updatedJobsList = jobsList.map(eachItem => ({
      companyLogoUrl: eachItem.company_logo_url,
      employmentType: eachItem.employment_type,
      jobDescription: eachItem.job_description,
      id: eachItem.id,
      location: eachItem.location,
      packagePerAnnum: eachItem.package_per_annum,
      rating: eachItem.rating,
      title: eachItem.title,
    }))
    this.setState({
      status: statusContstaints.success,
      jobdetailsList: updatedJobsList,
    })
  }

  getJobDetails = async () => {
    this.setState({status: statusContstaints.inProgress})

    const {search, activeSalaryRangeId, typesOfEmployementList} = this.state
    const employmentType = typesOfEmployementList.join()

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${activeSalaryRangeId}&search=${search}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const jobsList = data.jobs
      this.updateJobsList(jobsList)
    } else {
      this.setState({status: statusContstaints.failure})
    }
  }

  getSearchInput = event => {
    this.setState({search: event.target.value})
  }

  onEnterSearchValue = event => {
    if (event.key === 'Enter') {
      this.getJobDetails()
    }
  }

  addTypeOfEmployeeIdList = id => {
    this.setState(
      prevState => ({
        typesOfEmployementList: [...prevState.typesOfEmployementList, id],
      }),
      this.getJobDetails,
    )
  }

  removeTypeOfEmployeeIdList = id => {
    this.setState(prevState => {
      const filteredList = prevState.typesOfEmployementList.filter(
        eachItem => eachItem !== id,
      )
      return {typesOfEmployementList: filteredList}
    }, this.getJobDetails)
  }

  updateActiveSalaryRangeId = id => {
    this.setState({activeSalaryRangeId: id}, this.getJobDetails)
  }

  isLoading = () => (
    <div className="loader-container-jobs" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderSuccessView = () => {
    const {jobdetailsList} = this.state
    const jobsListLength = jobdetailsList.length !== 0
    return jobsListLength ? (
      <ul className="job-list-container">
        {jobdetailsList.map(eachItem => (
          <JobItem key={eachItem.id} jobItem={eachItem} />
        ))}
      </ul>
    ) : (
      <div className="no-products-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-proudcts-image"
        />
        <h1 className="no-products-heading">No Jobs Found</h1>
        <p className="no-products-description">
          We could not find any jobs. Try other filters.
        </p>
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
    const {search} = this.state
    return (
      <>
        <Header />
        <div className="jobs-card">
          <div className="jobs-filter-profile-container">
            <div className="search-sm-card">
              <input
                type="search"
                value={search}
                className="search"
                placeholder="Search"
                onChange={this.getSearchInput}
                onKeyDown={this.onEnterSearchValue}
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.getJobDetails}
                className="search-icon-button"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <Profile />
            <hr className="horizantal-line" />
            <h1 className="types-of-employeement-main-heading">
              Type Of Employeement
            </h1>
            <ul className="types-of-employeement">
              {employmentTypesList.map(eachItem => (
                <TypeOfEmployeement
                  key={eachItem.employmentTypeId}
                  employeeType={eachItem}
                  addTypeOfEmployeeIdList={this.addTypeOfEmployeeIdList}
                  removeTypeOfEmployeeIdList={this.removeTypeOfEmployeeIdList}
                />
              ))}
            </ul>
            <hr className="horizantal-line" />
            <h1 className="types-of-employeement-main-heading">Salary Range</h1>
            <ul className="types-of-employeement">
              {salaryRangesList.map(eachItem => (
                <SalaryRange
                  key={eachItem.salaryRangeId}
                  salaryRangeItem={eachItem}
                  updateActiveSalaryRangeId={this.updateActiveSalaryRangeId}
                />
              ))}
            </ul>
          </div>
          <div className="job-details-container">
            <div className="search-lg-card">
              <input
                type="search"
                value={search}
                className="search"
                placeholder="Search"
                onChange={this.getSearchInput}
                onKeyDown={this.onEnterSearchValue}
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.getJobDetails}
                className="search-icon-button"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <div className="JobDetails-card">{this.getJobDetailsList()}</div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
