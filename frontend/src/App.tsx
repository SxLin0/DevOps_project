import { useEffect, useState } from "react";
import "./App.css";

type HelloResponse = {
    message: string;
};

export default function App() {
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        fetch("/api/hello")
            .then((res) => res.json())
            .then((data: HelloResponse) => setMessage(data.message))
            .catch(() => setMessage("Failed to reach backend"));
    }, []);

    return (
        <div className="page">
            <h1>DevOps Demo</h1>
            <p className="message">{message}</p>
        </div>
    );
}
