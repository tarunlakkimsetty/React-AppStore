import './index.css'

const TabItem = props => {
  const {tabDetails, buttonClick, active} = props
  const {tabId, displayText} = tabDetails
  const style = active ? 'tab tab-active' : 'tab'
  const send = () => {
    buttonClick(tabId)
  }
  return (
    <li className="tab-list-item">
      <h1 className={style} onClick={send}>
        {displayText}
      </h1>
    </li>
  )
}
export default TabItem
