// FILE: src/shared/components/MenuToggleButton.jsx
// PURPOSE: The "Menu" button that opens and closes the side menu on phones.
//          (On big screens CSS hides this button, because the menu is always open.)
// PROPS: isOpen (true / false), onClick()
// USED IN: PortalSidebar, GenieSidebar

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MenuToggleButton(props) {
  let iconName = 'bi-list'
  if (props.isOpen) {
    iconName = 'bi-x-lg'
  }

  return (
    <button type="button" className="menu-toggle" onClick={props.onClick}>
      <span>Menu</span>
      <i className={'bi ' + iconName + ' fs-5'}></i>
    </button>
  )
}

export default MenuToggleButton
