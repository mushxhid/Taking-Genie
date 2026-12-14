// FILE: src/portal/components/OfferingSelector.jsx
// PURPOSE: Dropdown where a teacher picks one of his/her courses (offerings).
// PROPS: offerings (list from describeOffering), selectedId, onSelect(offeringId)

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function OfferingSelector(props) {
  return (
    <select
      className="form-select"
      value={props.selectedId}
      onChange={function (event) { props.onSelect(event.target.value) }}
    >
      {props.offerings.map(function (offering) {
        return (
          <option key={offering.offeringId} value={offering.offeringId}>
            {offering.courseCode} - {offering.courseTitle} ({offering.className})
          </option>
        )
      })}
    </select>
  )
}

export default OfferingSelector
