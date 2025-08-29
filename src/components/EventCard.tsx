import { Link } from "react-router-dom";
import type { Event } from "../types";

interface Props {
    event: Event;
    toggleBookmark: (id: number, bookmarked: boolean) => void;

}

const EventCard: React.FC<Props> = ({ event, toggleBookmark }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between">
            <div>
                <h2 className="text-l font-bold">{event.title}</h2>
                <p className="text-gray-500">{event.date}   {event.location}</p>
                <span className="inline-block bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">
                    {event.category}
                </span>
                <p className="mt-2 text-gray-700">{event.description}</p>
            </div>
            <div className="flex justify-between mt-4">
                <Link to={`/events/${event.id}`} className="text-blue-600 underline">
                    View Details
                </Link>
                <button
                    onClick={() => toggleBookmark(event.id, !event.bookmarked)}
                    className={`px-3 py-1 rounded ${
                      event.bookmarked ? "bg-red-500 text-white" : "bg-gray-200"
                    }`}
                >
                    {event.bookmarked ? "Unbookmark" : "Bookmark"}
                </button>
            </div>
        </div> 
    );
};

export default EventCard;