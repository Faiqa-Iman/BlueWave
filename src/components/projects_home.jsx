import { handleImageError } from '../utils/imageHandler';
import './Projects_home.css';
export const Projects = (props) => {
  return (
    <div className='col-md-4 project-card'>
      <img src={props.imgSrc} onError={handleImageError} className="img-fluid rounded mb-2" alt={props.name} />
      <h5>{props.name}</h5>
      <p>{props.description}</p>
    </div>
  )
}
export default Projects;

