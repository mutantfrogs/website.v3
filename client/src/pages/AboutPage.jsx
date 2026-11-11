import Window from "../components/Window"
import placeholder from "../assets/images/placeholder.gif"
import github from '../assets/images/github.png'
import youtube from '../assets/images/youtube.png'
import bluesky from '../assets/images/bluesky.png'
import discord from '../assets/images/discord.png'

function AboutPage() {

  //calculate age
  let birthday = new Date("2000-10-31")
  let today = new Date()
  let age = today.getFullYear() - birthday.getFullYear()
  if(birthday.getMonth() >= today.getMonth()){
    if(birthday.getDate() >= today.getDate()){
      age--
    }
  }
  
  return (
    <Window
      className="pageWindow"
      title="🖥️ my computer">
        <div className="flexColumn pageSpacer">
          <div>
              <article role="tabpanel" className="pageArticle" style={{maxWidth:'695px'}}>
                <p className="aboutText">
                  hello! my name is <b>jules (they/they)</b> aka <b>mutantfrogs</b>. 
                  i am a {age} year old artist, developer, and proud netizen. 
                  this website is a labor of love, and most things i create are posted here.
                  please have a look around! there might even be a secret or two O_o
                </p>
                <img src={placeholder} style={{width:"300px"}}></img>
                <div className='flexRow'>
                  <a target="_blank" href="https://bsky.app/profile/mutantfro.gs">
                      <img className="socialsBtn" src={bluesky} alt="Blue Sky" />
                      </a>
                  <a target="_blank" href="https://www.youtube.com/@mutantfrogs">
                      <img className="socialsBtn" src={youtube} alt="YouTube" />
                      </a>
                  <a target="_blank" href="https://github.com/mutantfrogs">
                      <img className="socialsBtn" src={github} alt="GitHub" />
                      </a>
                  <a target="_blank" href="https://discord.com/users/272445901593903114">
                      <img className="socialsBtn" src={discord} alt="Discord" />
                      </a>
              </div>
              <div className='centeredText'>
                <p> (i'm barely active on anything but this is where else you can find me!) </p>
              </div>
            </article>
          </div>  
        </div>
    </Window>
  )
}

export default AboutPage