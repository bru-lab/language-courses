

const Curso=({img, title, caption, curso})=>{
    return(
        <div className="curso">
        <img src={img} alt={title}></img>
        <h3>{title}</h3>
        <p>{caption}</p>
        <a href={curso}>visitar</a>
        </div>
       
    )
    
}
export default Curso