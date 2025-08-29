import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import type { Event } from "../types";

const EventsPage = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {
        axios.get<Event[]>("http://localhost:5000/events").then(res => setEvents(res.data));
    }, []);

    const toggleBookmark = async (id: number, bookmarked: boolean) => {
        await axios.patch(`http://localhost:5000/events/${id}`, { bookmarked });
        setEvents(events.map(ev => (ev.id === id ? { ...ev, bookmarked } : ev)));
    };


    const filtered = events.filter(ev => ev.title.toLowerCase().includes(search.toLowerCase()) && (category === "All" || ev.category === category));

    return (
        <div className="p-4">
            <div className="flex gap-4 mb-4">
                <input type="text" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} className="border px-3 py-2 rounded w-full" />
                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="border px-3 py-2 rounded"
                >
                 <option>All</option>
                 <option>Tech</option>
                 <option>Music</option>
                 <option>Art</option>
             </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {filtered.map(event => (
                    <EventCard key={event.id} event={event} toggleBookmark={toggleBookmark} />
                ))}
            </div>
        </div>
    )
}

export default EventsPage;