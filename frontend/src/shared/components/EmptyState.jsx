// FILE: src/shared/components/EmptyState.jsx
// PURPOSE: Message shown when a list is empty (e.g. "No classes today").
// PROPS: icon, message

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function EmptyState(props) {
  return (
    <div className="text-center text-muted py-4">
      <i className={'bi ' + props.icon + ' fs-1 d-block mb-2'}></i>
      {props.message}
    </div>
  )
}

export default EmptyState
