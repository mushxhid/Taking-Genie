// FILE: src/shared/components/SearchBox.jsx
// PURPOSE: A text box with a search icon.
// PROPS: value, onChange (function that receives the new text), placeholder

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function SearchBox(props) {
  return (
    <div className="input-group">
      <span className="input-group-text bg-white">
        <i className="bi bi-search"></i>
      </span>
      <input
        type="text"
        className="form-control"
        placeholder={props.placeholder}
        value={props.value}
        onChange={function (event) {
          props.onChange(event.target.value)
        }}
      />
    </div>
  )
}

export default SearchBox
