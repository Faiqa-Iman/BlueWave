import './mission_about.css';

export const Mission_about = (props) => {
    return (
        <div className="mission-card">
            <img src={props.imgSrc} alt={props.title} />
            <div className="mission-content">
                <h3>{props.title}</h3>
                <p>{props.content}</p>
            </div>
        </div>
    );
}                                                           
export default Mission_about;