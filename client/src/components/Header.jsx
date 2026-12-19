import { useState, useContext } from 'react'
import { Link, useLocation } from 'react-router';
import { SecretContext } from "../context/SecretContext"
import Window from "../components/Window"
import Modal from '../components/Modal';
import Splashtext from "../components/Splashtext"
import confetti from "@hiseb/confetti";

function Header(){
    const {secrets, setSecrets} = useContext(SecretContext)
    const [modalOpen, setModalOpen] = useState(false)

    const location = useLocation();

    //sets the header text based on what page user is currently on
    const getHeaderText = () => {
        if(location.pathname == '/'){
            return "about"
        }
        else if(location.pathname.includes('/explore')){
            return "explore"
        }
        else if(location.pathname.includes('/notes')){
            return "notes"
        }
        else{
            return "404"
        }
    };

    const handleSubmit = (formData) => {
        let input = (formData.get("input")).toLowerCase()
        let confettiSettings = {
            position: { x: 980, y: 540 },
            count: 100,	
            size: 1,
            velocity: 200,
            fade: true,
        }

        //if secret is correct and hasn't been seen yet. mark as seen and enable
        switch(input){
            case secrets.artArchive.password:
                if(!secrets.artArchive.seen){
                    setSecrets(prev => ({...prev, artArchive:{seen: true, enabled: true}}))
                    confetti(confettiSettings)
                }
                break;
            case secrets.hiddenNotes.password:
                if(!secrets.hiddenNotes.seen){
                    setSecrets(prev => ({...prev, hiddenNotes:{seen: true, enabled: true}}))
                    confetti(confettiSettings)
                }
                break;
            default:
        }
    }

    return(
        <>
            <Window 
                className="headerWindow"
                title="🐸 mutantfro.gs" 
                helpBtn={() => {setModalOpen(true)}}
                closeBtn={() => {}}>
                <div>
                    <Splashtext/>
                    <h1 className="headerText">{getHeaderText()}</h1>
                    <div className='flexRow'>
                        <Link to="/">
                            <button className='headerNavigationBtn'>about</button>
                            </Link>
                        <Link to="/explore/artwork">
                            <button className='headerNavigationBtn'>explore</button>
                            </Link>
                        <Link to="/notes">
                            <button className='headerNavigationBtn'>notes</button>
                            </Link>
                    </div>

                    <div className="status-bar">
                        <p className="status-bar-field">
                            <marquee>welcome to my website and please enjoy your stay!</marquee>
                            </p>
                    </div>
                </div>
            </Window>
            
            <Modal isOpen={modalOpen}>
                <Window title="👽 hmm?" closeBtn={() => {setModalOpen(false)}}>
                    <div class="flexColumn" style={{margin: '30px'}}>
                        <form class="flexColumn" action={handleSubmit}>
                            <input type="text" name="input" autoComplete='off' style={{padding: '10px', marginBottom: '5px'}}></input>
                            <button type="submit">Submit</button>
                        </form>

                        <hr style={{width: "90px"}}/>
                        
                        {/*doArtArchive toggle*/}
                        <div class="field-row">
                            <input  
                                disabled={!secrets.artArchive.seen} 
                                checked={secrets.artArchive.enabled} 
                                type="checkbox" 
                                id="secret1" 
                                onClick={() => {
                                    setSecrets(prev => ({...prev, artArchive:{...prev.artArchive, enabled: !prev.artArchive.enabled}}))}}/>
                            <label for="secret1">{secrets.artArchive.seen ? "doArtArchive" : "? ? ?"}</label>
                        </div>

                        {/*doHiddenNotes toggle*/}
                        <div class="field-row">
                            <input 
                                disabled={!secrets.hiddenNotes.seen} 
                                checked={secrets.hiddenNotes.enabled} 
                                type="checkbox" 
                                id="secret2"
                                onClick={() => {
                                    setSecrets(prev => ({...prev, hiddenNotes:{...prev.hiddenNotes, enabled: !prev.hiddenNotes.enabled}}))}}/>
                            <label for="secret2">{secrets.hiddenNotes.seen ? "doHiddenNotes" : "? ? ?"}</label>
                        </div>                        
                    </div>
                </Window>
            </Modal>
        </>
    )
}

export default Header