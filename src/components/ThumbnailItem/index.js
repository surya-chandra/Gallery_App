// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, setActiveImage} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails

  const onClickThumbnail = () => {
    setActiveImage(id)
  }

  const activeClass = isActive ? 'active-thumbnail' : ''

  return (
    <li className="thumbnail-item">
      <button
        className="thumbnail-btn"
        type="button"
        onClick={onClickThumbnail}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`thumbnail-image ${activeClass}`}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
