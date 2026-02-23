import { useNavigate } from "react-router-dom";

export default function HotelCard({ hotel }) {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-900 p-6 rounded-xl text-white w-80">
      <h2 className="text-xl font-semibold mb-2">
        {hotel.name}
      </h2>

      <p>Address:{hotel.location}</p>
      <p>Location:{hotel.address}</p>
      <p>Total Rooms: {hotel.rooms}</p>

      <button
        onClick={() => navigate(`/rooms/${hotel.id}`)}
        className="mt-4 border px-4 py-2 rounded"
      >
        View Rooms
      </button>
    </div>
  );
}