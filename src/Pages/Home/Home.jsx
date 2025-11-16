import Sidebar from '../../Components/Sidebar/Sidebar';
import './Home.css'
import Feed from '../../Components/Feed/Feed'


export default function HomePage({sidebar}){




    return(<>
        
        
            <Sidebar sidebar={sidebar}></Sidebar> 
            <Feed sidebar={sidebar}></Feed>
            
       
       
    
    
    
    </>);
}