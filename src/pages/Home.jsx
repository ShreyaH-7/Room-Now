import Navbar from "../components/Navbar";
import HotelCard from "../components/HotelCard";
const hotels=[
    {
        id:1,
        name:"Hotel Royal",
        location:'Banglore',
        address:'MG-Road',
        rooms:9,  
    },
    {
        id:2,
        name:"Hotel Paradise",
        location:'Banglore',
        address:'IndiraNagar',
        rooms:10,
    },
      {
        id:3,
        name:"Hotel Grand",
        location:'Hyderabad',
        address:'HiTech City',
        rooms:6,
    },
    {
        id:4,
        name:"Hotel Rich",
        location:'Hyderabad',
        address:'J.P Nagar',
        rooms:11,
    },
]
export default function Home (){
    return(
        <div className="min-h-screen bg-black">
        <Navbar/>
        <h1 className='text-white text-3xl font-semibold text-center mt-10'>Welcome to Book Now</h1>
        <div className='flex flex-wrap gap-8 justify-center mt-12'>
            {hotels.map((hotel)=>(
                <HotelCard key={hotel.id} hotel={hotel} />
            ))}
        </div>
    </div>
    );
}