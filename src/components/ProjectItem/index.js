import "./index.css"

const ProjectItem=(props)=>{
    const {projectDetails}=props
    const {projectId,imageURL,category,title,description}=projectDetails

    return(
        <>
        <li className="project-item-container">
            <img src={imageURL} alt="avatar" className="image" />
            <div className="text-container">
                <h1 className="head">{title}</h1>
                <p className="para">{description}</p>
           
             </div>
        </li>
        </>
    )
}
export default ProjectItem