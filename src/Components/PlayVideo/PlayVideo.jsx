import './PlayVideo.css'
import video from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import khubaib from '../../assets/khubaib.jpg'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
export default function PlayVideo(){




    return(<>

         <div className='play-video'>
            <video src={video} autoPlay muted></video>
            <h2>Video Title</h2>
        

            <div className='video-info'>
                <p>273k views &bull; 2 days ago</p>
                <div>
                    <span><img src={like} alt="" />244</span>
                    <span><img src={dislike} alt="" />2</span>
                    <span><img src={share} alt="" /></span>
                    <span><img src={save} alt="" /></span>
                </div>
               
            </div>
            <hr id='line'/>
            <div className='publisher'>
               
                <img src={khubaib} alt="" />
                
                <div>
                    <p>Channel Name</p>
                    <span>200k Subscribers</span>
                </div>

                <button>Subscribed</button>

             </div>


             <div className='video-description'>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                   Obcaecati nulla laborum dignissimos eum est fugit? Repellat obc
                   aecati ipsa architecto dolores? Et ducimus fugiat repellendus mag
                   ni voluptatum dolorum sunt! Tempora, error?</p>

                <hr />

                <h4>Comments</h4>
             </div>

             <div className='comments'>

                <img src={khubaib} alt="" />

                <div className='commment'>
                    <h4>@name <span> &bull;2days ago</span></h4>
                    <p>This is nice video Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur dolores culpa at, nihil consequuntur incidunt aliquid consequatur officiis libero in sit rerum odit, temporibus quia sed. Velit laborum doloribus facilis.</p>
                    <div className='comments-action'>
                        <img src={like} alt="" /><span>244</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
                
                



             </div>

         </div>







        
    
    
    
    </>);
}