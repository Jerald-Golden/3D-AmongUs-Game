import React, { useEffect, useState } from "react";
import { useLobby } from "../../multiplayer/lobbyContext";
import generateRandomName from "./nameGenerator";

type RoomId = {
    roomName: string;
    roomId: string | undefined;
};

interface LandingPageProps {
    onEnterGame: (name: string, room: RoomId) => void;
}

const bannedNames = ["observer", "admin", "root", "server", "system"];

const LandingPage: React.FC<LandingPageProps> = ({ onEnterGame }) => {
    const [name, setName] = useState("");
    const [isEditingName, setIsEditingName] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [newRoomName, setNewRoomName] = useState("");
    const [isCreatingRoom, setIsCreatingRoom] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    // const [isPrivateRoom, setIsPrivateRoom] = useState(false);
    // const [playerCount, setPlayerCount] = useState(2);
    const { rooms, client } = useLobby();

    useEffect(() => {
        let storedName = localStorage.getItem("playerName");
        if (!storedName) {
            storedName = generateRandomName();
            localStorage.setItem("playerName", storedName);
        }
        setName(storedName);
    }, []);

    const handleNameSubmit = () => {
        if (bannedNames.includes(name.trim().toLowerCase())) {
            setErrorMessage("This name is not allowed.");
        } else {
            if (name.trim() === "") {
                const randomName = generateRandomName();
                setName(randomName);
                localStorage.setItem("playerName", randomName);
            } else {
                localStorage.setItem("playerName", name);
            }
            setErrorMessage("");
            setIsEditingName(false);
        }
    };

    const joinRoom = (room: { roomId: string; name: string }) => {
        if (!client) return;
        onEnterGame(name, { roomName: room.name, roomId: room.roomId });
    };

    const createRoom = () => {
        if (!newRoomName.trim()) {
            setErrorMessage("Room name cannot be empty.");
            return;
        }
        setErrorMessage("");
        onEnterGame(name, { roomName: newRoomName, roomId: undefined });
        setIsCreatingRoom(false);
    };

    const filteredRooms = rooms.filter((room) =>
        room.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="starting-page">
            <div className="player-name-container">
                <div className="name-input-wrapper">
                    <span className="edit-icon" onClick={() => setIsEditingName(!isEditingName)}>
                        ✎
                    </span>
                    {isEditingName ? (
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={handleNameSubmit}
                            className="player-name-input"
                            placeholder="Enter your name..."
                            autoFocus
                        />
                    ) : (
                        <span className="player-name-display">{name}</span>
                    )}
                </div>
                {errorMessage && !isCreatingRoom && <div className="error-message">{errorMessage}</div>}
            </div>

            <div className="room-list">
                <div className="room-list-header">
                    <button onClick={() => setIsCreatingRoom(true)} className="create-room-button">
                        +
                    </button>
                    <h3>Available Rooms</h3>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search rooms..."
                        className="search-bar"
                    />
                </div>

                {isCreatingRoom && (
                    <div className="overlay">
                        <div className="overlay-content">
                            <h3>Create a New Room</h3>
                            <input
                                type="text"
                                value={newRoomName}
                                onChange={(e) => setNewRoomName(e.target.value)}
                                placeholder="Enter room name..."
                                className="starting-page-input"
                            />
                            {errorMessage && <div className="error-message">{errorMessage}</div>}
                            {/* <div className="player-count-slider">
                                <label>Players: {playerCount}</label>
                                <input
                                    type="range"
                                    min="2"
                                    max="10"
                                    value={playerCount}
                                    onChange={(e) => setPlayerCount(Number(e.target.value))}
                                />
                            </div>
                            <div className="private-room-checkbox">
                                <label>
                                    Private Room
                                    <input
                                        type="checkbox"
                                        checked={isPrivateRoom}
                                        onChange={(e) => setIsPrivateRoom(e.target.checked)}
                                    />
                                </label>
                            </div> */}
                            <div className="overlay-buttons">
                                <button onClick={createRoom} className="confirm-button">
                                    Create
                                </button>
                                <button onClick={() => { setIsCreatingRoom(false); setErrorMessage("") }} className="cancel-button">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <table className="room-table">
                    <thead>
                        <tr>
                            <th>Room Name</th>
                            <th>Players</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    {filteredRooms.length > 0 && (
                        <tbody>
                            {filteredRooms.map((room) => (
                                <tr key={room.roomId} className="room-card">
                                    <td>{room.name}</td>
                                    <td>{room.clients}</td>
                                    <td>
                                        <button className="join-room-button" onClick={() => joinRoom(room)}>
                                            Join
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    )}
                </table>
                {filteredRooms.length === 0 &&
                    <div className="no-rooms-message">
                        No rooms available. Create a new one!
                    </div>
                }
            </div>
        </div>
    );
};

export default LandingPage;