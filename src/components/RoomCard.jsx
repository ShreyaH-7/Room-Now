export default function RoomCard({ room, onBook }) {
  return (
    <div
      onClick={() => {
        if (room.available) {
          onBook(room.number);
        }
      }}
      className={`p-5 rounded-xl w-48 border text-center transition duration-300
        ${
          room.available
            ? "bg-gray-900 border-gray-800 hover:bg-gray-800 cursor-pointer"
            : "bg-gray-800 border-gray-700 opacity-60 cursor-not-allowed"
        }`}
    >
      <h3 className="font-semibold text-white text-lg">
        Room {room.number}
      </h3>
      
      <p className="text-sm mt-1 text-gray-300">
        {room.type} - ₹{room.price}
      </p>

      <p
        className={`text-sm mt-2 font-medium ${
          room.available ? "text-green-400" : "text-red-400"
        }`}
      >
        {room.available ? "AVAILABLE" : "NOT AVAILABLE"}
      </p>
    </div>
  );
}