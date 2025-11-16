import './Sidebar.css'
import Automobiles from '../../assets/automobiles.png'
import Games from '../../assets/game_icon.png'
import Entertainment from '../../assets/entertainment.png'
import Blogs from '../../assets/blogs.png'
import Music from '../../assets/music.png'
import News from '../../assets/news.png'
import Tech from '../../assets/tech.png'
import Sports from'../../assets/sports.png'
import Home from'../../assets/home.png'
import jack from'../../assets/jack.png'
import simon from'../../assets/simon.png'
import tom from'../../assets/tom.png'
import megan from'../../assets/megan.png'
import cameron from'../../assets/cameron.png'
export default function Sidebar({sidebar}){

    const sbicons=[{adress:Home,name:"Home"},
        {adress:Games,name:"Games"},
         {adress:Automobiles,name:"Automobiles"},
         {adress:Sports,name:"Sports"},
         {adress:Entertainment,name:"Entertainment"},
         {adress:Tech,name:"Tech"},
         {adress:Music,name:"Music"},
         {adress:Blogs, name:"Blogs"},
         {adress:News,name:"News"}];


     const subs=[
        {adress:jack,name:"PewDiePie"},
         {adress:simon,name:"5-Minute Crafts"},
         {adress:tom,name:"Tom"},
         {adress:megan,name:"Megan"},
         {adress:cameron,name:"Cameron"}];


    return(<>
    
    <div className={`Sidebar ${sidebar?"":"small-sidebar"}`}>
        <div className='shortcut-links'>
            {sbicons.map((sbicon,index)=>{return(
                <div className='side-links' key={index}>
                    <img src={sbicon.adress}  /><p>{sbicon.name}</p>
                </div>);
            })}
        </div>
        <hr />
        
        <div className='subscribed'>
            <h3>Subscribed</h3>
             {subs.map((sub,index)=>{return(
                <div className='side-links' key={index}>
                    <img src={sub.adress}  /><p>{sub.name}</p>
                </div>);
            })}
        




        </div>



    </div>
    
    
    </>);
}