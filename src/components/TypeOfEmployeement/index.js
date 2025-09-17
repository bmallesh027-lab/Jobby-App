import {Component} from 'react'
import './index.css'

class TypeOfEmployeement extends Component {
  state = {activeCheckbox: false}

  getEmployeeId = () => {
    const {
      employeeType,
      addTypeOfEmployeeIdList,
      removeTypeOfEmployeeIdList,
    } = this.props
    const {employmentTypeId} = employeeType
    const {activeCheckbox} = this.state
    if (activeCheckbox === false) {
      this.setState({activeCheckbox: true})
      addTypeOfEmployeeIdList(employmentTypeId)
    } else {
      removeTypeOfEmployeeIdList(employmentTypeId)
      this.setState({activeCheckbox: false})
    }
  }

  render() {
    const {employeeType} = this.props
    const {label} = employeeType
    const {activeCheckbox} = this.state
    return (
      <li className="employee-item">
        <input
          type="checkbox"
          id={label}
          onChange={this.getEmployeeId}
          checked={activeCheckbox}
        />
        <label htmlFor={label} className="label-employee">
          {label}
        </label>
      </li>
    )
  }
}

export default TypeOfEmployeement
