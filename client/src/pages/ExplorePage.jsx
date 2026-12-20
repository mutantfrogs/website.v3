import { useState, useContext } from "react"
import { Link, useParams, useNavigate } from "react-router"
import { SecretContext } from "../context/SecretContext"
import Window from "../components/Window"
import Modal from "../components/Modal"
import artData from "../assets/data/artwork.json"

function ExplorePage() {
  let routerNavigate = useNavigate();
  let routerParams = useParams()
  const artTabId = "artwork"
  const debugTabId = "debug"
  const {secrets, setSecrets} = useContext(SecretContext)
  const [isLoading, setIsLoading] = useState(true)

  const populateArt = (year) => {
    //return nothing if enableArtArchive secret isn't actiavted
    if(secrets.artArchive.enabled == false && year < 2021){
      return
    }
    
    //filter json by year
    const filteredArt = artData.filter(x => x.year === year)

    //create array of buttons
    const buttonData = filteredArt.map(x => (
      <button key={x.id} className="exploreMediaBtn">
        <Link to={`${x.id}`}>
          <img 
            src={`/art/${year}/thumbnails/${x.id}.png`}
            onClick={() => {setIsLoading(true)}}/>
        </Link>
      </button>
    ))

    //return nothing if no artwork exists for the year
    if(buttonData.length == 0){
      return
    }
    
    //return header+buttons
    return <div>
        <h2 className='articleHeader'>{year}</h2>
        <hr/>
        {buttonData}
      </div>
  }

  const getArtPropety = (postId, property) => {
    //return early if routerParam is not accessible
    if(postId == null){
      return
    }

    var art = artData.find(x => x.id == postId)
    
    switch(property){
      case 'src':
        return `/art/${art.year}/${art.id}.${art.filetype}`
      case 'title':
        return `🌎 ${art.id}.${art.filetype}`;
      case 'description':
        return art.description;
    }
  }

  return(
    <div>
      <Window
        className="pageWindow"
        title="📁 file explorer">
          <div className="flexColumn pageSpacer">
            <div>
              <menu role="tablist" style={{marginLeft:"40px"}}>
                  <Link to='/explore/artwork' className="removeLinkStyle">
                    <button aria-selected={routerParams.tab === artTabId} aria-controls={artTabId}>{artTabId}</button>
                  </Link>
                  <Link to='/explore/debug' className="removeLinkStyle">
                    <button aria-selected={routerParams.tab === debugTabId} aria-controls={debugTabId}>{debugTabId}</button>
                  </Link>
              </menu>
                <article role="tabpanel" className="pageArticle">
                  {/*art tab*/}
                  <div hidden={routerParams.tab !== artTabId}>
                    {populateArt(2026)}
                    {populateArt(2025)}
                    {populateArt(2024)}
                    {populateArt(2023)}
                    {populateArt(2022)}
                    {populateArt(2021)}
                    {populateArt(2020)}
                    {populateArt(2019)}
                    {populateArt(2018)}
                    {populateArt(2017)}
                    {populateArt(2016)}
                  </div>

                  {/*wip tab*/}
                  <div hidden={routerParams.tab !== debugTabId}>
                    <div className="flexColumn">
                      <button>placeholder</button>
                    </div>
                  </div>
                </article>
            </div>  
          </div>
      </Window>

      {/*modal*/}
      <Modal isOpen={routerParams.post != null}>
        <Window 
          className="exploreModalWindow" 
          title={getArtPropety(routerParams.post, "title")} 
          closeBtn={() => {routerNavigate(`/explore/${routerParams.tab}`)}}>
          {/*progress bar style in JSX because wasn't cenetering correctly as a class*/}
          {isLoading && <progress style={{    
            position: 'absolute',
            zIndex: 10000,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'}}
            />}
          <img 
            className="exploreModalImage"
            src={getArtPropety(routerParams.post, "src")}
            onLoad={() => {setIsLoading(false)}}/>
        </Window>
      </Modal>
    </div>
  )
}

export default ExplorePage