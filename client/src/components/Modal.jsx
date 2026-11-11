//components that utilize modal must keep it's open state
function Modal({isOpen, children}){
    if(!isOpen) return null

    return(
        <div className="overlay">
            {children}
        </div>
    )
}

export default Modal