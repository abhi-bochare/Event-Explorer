import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Event } from "../types";
import axios from "axios";

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState<Event | null>(null);

    useEffect(() => {
        axios.get<Event>(`http://localhost:5000/events/${id}`).then(res => setEvent(res.data));
    });

    if(!event){
        return <p>Loading....</p>;
    }

    return(
        <>
        <div>
            <h1>{event.title}</h1>
            <p>{event.date}    {event.location}</p>
            <p>Category: {event.category}</p>
            <p>{event.description}</p>
        </div>
        </>
    )
}

export default EventDetails;