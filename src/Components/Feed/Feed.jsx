import './Feed.css'
import { Link } from 'react-router-dom'
import t1 from '../../assets/thumbnail1.png'
import t2 from '../../assets/thumbnail2.png'
import t3 from '../../assets/thumbnail3.png'
import t4 from '../../assets/thumbnail4.png'
import t5 from '../../assets/thumbnail5.png'
import t6 from '../../assets/thumbnail6.png'
import t7 from '../../assets/thumbnail7.png'
import t8 from '../../assets/thumbnail8.png'


export default function Feed({sidebar}){

    const arrs=[
        {address:t1,title:"Video1",cname:"User 1",views:"273kviews \u2022 2 days ago"},
        {address:t2,title:"Video2",cname:"User 2",views:"273kviews \u2022 2 days ago"},
        {address:t3,title:"Video3",cname:"User 3",views:"273kviews \u2022 2 days ago"},
        {address:t4,title:"Video4",cname:"User 4",views:"273kviews \u2022 2 days ago"},
        {address:t5,title:"Video5",cname:"User 5",views:"273kviews \u2022 2 days ago"},
        {address:t6,title:"Video6",cname:"User 6",views:"273kviews \u2022 2 days ago"},
        {address:t7,title:"Video7",cname:"User 7",views:"273kviews \u2022 2 days ago"},
        {address:t8,title:"Video8",cname:"User 8",views:"273kviews \u2022 2 days ago"},
        {address:t1,title:"Video1",cname:"User 1",views:"273kviews \u2022 2 days ago"},
        {address:t2,title:"Video2",cname:"User 2",views:"273kviews \u2022 2 days ago"},
        {address:t3,title:"Video3",cname:"User 3",views:"273kviews \u2022 2 days ago"},
        {address:t4,title:"Video4",cname:"User 4",views:"273kviews \u2022 2 days ago"},
        {address:t5,title:"Video5",cname:"User 5",views:"273kviews \u2022 2 days ago"},
        {address:t6,title:"Video6",cname:"User 6",views:"273kviews \u2022 2 days ago"},
        {address:t7,title:"Video7",cname:"User 7",views:"273kviews \u2022 2 days ago"},
        {address:t8,title:"Video8",cname:"User 8",views:"273kviews \u2022 2 days ago"},


    ]



    return(<>
   <div className={`Feed ${sidebar?"":"large-Feed"}`}>
       
       {arrs.map((arr,index)=>{
        return(
            <Link to="/videopage"  className='card'> 
            <img src={arr.address}  />
            <h2>{arr.title}</h2>
            <h3>{arr.cname}</h3>
            <p>{arr.views}</p>
            </Link>

        );
       }
    
    
     )} 
    
    
    </div> 
    
    
    
    
    </>);
}