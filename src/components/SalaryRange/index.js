import './index.css'

const SalaryRange = props => {
  const {salaryRangeItem, updateActiveSalaryRangeId} = props
  const {label, salaryRangeId} = salaryRangeItem

  const getSalaryId = () => {
    updateActiveSalaryRangeId(salaryRangeId)
  }

  return (
    <li className="employee-item">
      <input
        type="radio"
        id={label}
        value={salaryRangeId}
        name="salaryRange"
        onChange={getSalaryId}
      />
      <label htmlFor={label} className="label-employee">
        {label}
      </label>
    </li>
  )
}

export default SalaryRange
