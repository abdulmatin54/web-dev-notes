import UserCard from "./components/UserCard"
import lovepic from "./assets/lovepic.jpg"
import maharana from "./assets/maharana.jpg"
import Prithviraj from "./assets/PrithviRaj.jpg"




function App() {

  return (
   <div className="container">
    <UserCard name="Love Rana" desc="desc1"  image={lovepic} style = {{"border-radius":"10px"}}/>
    <UserCard name="Mharana Pratap" desc="desc2" image={maharana} style = {{"border-radius":"10px"}}/>
    <UserCard name="PrithviRaj Chauhan" desc="desc3" image={Prithviraj} style = {{"border-radius":"10px"}}/>
   </div>
  )
}

export default App
