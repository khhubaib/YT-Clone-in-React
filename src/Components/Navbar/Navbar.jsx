import './Navbar.css'
import  more_icon from '../../assets/more.png'
import  menu_icon from '../../assets/menu.png'
import  upload_icon from '../../assets/upload.png'
import  profile_icon from '../../assets/khubaib.jpg'
import  search_icon from '../../assets/search.png'
import  notification_icon from '../../assets/notification.png'
import  logo from '../../assets/logo.png'







export default function Navbar({setSidebar}){




    return(<>
    
    <nav className='flex-div'>
        <div className='nav-left flex-div'>
        <img src={menu_icon} onClick={()=>setSidebar(s=>s===true?false:true)} className='menu-Icon'  />
        <img src={logo}  className='logo-Icon' />

        </div>

            <div className='nav-middle flex-div'>
                <div className='searchbox flex-div'>
                    <input type="text" className='search-bar' id="" placeholder='search' />
                    <img src={search_icon} className='search-Icon' />

                 </div>
            </div>

        <div className='nav-right flex-div'>
        <img src={upload_icon} className='upload-Icon' />
        <img src={more_icon} className='more-Icon' />
        <img src={notification_icon} className='notification-Icon' />    
        <img src={profile_icon} className='profile-Icon' />
        </div>


    </nav>
    
    
    
    </>);
}