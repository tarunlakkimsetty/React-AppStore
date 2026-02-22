import './index.css'

const AppItem = props => {
  const {appDetails} = props
  const {appName, imageUrl} = appDetails
  return (
    <li className="app-item">
      <img src={imageUrl} className="image" alt={appName} />
      <p className="paragraph">{appName}</p>
    </li>
  )
}
export default AppItem
