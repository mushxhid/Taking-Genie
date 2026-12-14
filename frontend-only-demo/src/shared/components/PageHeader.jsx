// FILE: src/shared/components/PageHeader.jsx
// PURPOSE: Title + small description at the top of every page, with a line under it.
// PROPS: title, subtitle, children (optional buttons on the right)
//        (icon is accepted but not shown, to keep page titles plain)

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function PageHeader(props) {
  return (
    <div className="page-header d-flex justify-content-between align-items-end flex-wrap gap-2">
      <div>
        <h4>{props.title}</h4>
        <div className="text-muted">{props.subtitle}</div>
      </div>
      <div>{props.children}</div>
    </div>
  )
}

export default PageHeader
