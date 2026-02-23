import { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";
const hotels = [
  { id: 1, name: "Hotel Royal", rooms: 9 },
  { id: 2, name: "Hotel Paradise", rooms: 10 },
  { id: 3, name: "Hotel Grand", rooms: 6 },
];
const makeRooms = (count) =>
  Array.from({ length: count }, (_, i) => ({
    number: i + 1,
    available: true,
    type: i % 2 === 0 ? "Deluxe" : "Plain",
    price: i % 2 === 0 ? 2500 : 1500,
  }));

export default function Rooms() {
  const { id } = useParams();
  const hotelId = parseInt(id, 10);
  const hotel = hotels.find((h) => h.id === hotelId);
  const roomCount = hotel ? hotel.rooms : 5;

  const [rooms, setRooms] = useState(() => makeRooms(roomCount));

  const handleBook = (roomNumber) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) =>
        room.number === roomNumber
          ? { ...room, available: false }
          : room
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <h1 className="text-3xl text-center mt-10">
        Rooms for Hotel ID: {id}
      </h1>

      <div className="flex flex-wrap gap-6 justify-center mt-10">
        {rooms.map((room) => (
          <RoomCard
            key={room.number}
            room={room}
            onBook={handleBook}
          />
        ))}
      </div>
    </div>
  );
}