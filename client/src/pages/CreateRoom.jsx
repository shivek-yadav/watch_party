import { useState } from "react";
import { Crown, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import { createRoom } from "../lib/api";

function CreateRoom() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [roomName, setRoomName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateRoom = async (event) => {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    try {
      setLoading(true);

      const result = await createRoom({
        name: name.trim(),
        roomName: roomName.trim(),
      });

      const { roomId, roomCode, host } = result.data;
      sessionStorage.setItem(
  "watchPartyParticipant",
  JSON.stringify(host)
);

sessionStorage.setItem(
  "watchPartyRoomId",
  roomId
);

      navigate(`/room/${roomId}`, {
        state: {
          roomCode,
          participant: host,
        },
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition mb-6"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <Card className="p-8">

            <div className="text-center mb-8">
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Crown size={26} />
              </div>

              <h1 className="text-3xl font-bold">
                Create Your Room
              </h1>

              <p className="mt-3 text-white/50">
                Create a watch party and invite your friends.
              </p>
            </div>

            <form
              onSubmit={handleCreateRoom}
              className="space-y-5"
            >
              <Input
                label="Your Name"
                placeholder="Enter your name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
              />

              <Input
                label="Room Name"
                placeholder="Friday Movie Night"
                value={roomName}
                onChange={(event) =>
                  setRoomName(event.target.value)
                }
              />

              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2"
              >
                {loading ? "Creating..." : "Create Room"}

                {!loading && <Crown size={18} />}
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/50 text-center">
                You will automatically become the{" "}
                <span className="text-purple-400 font-medium">
                  Host
                </span>{" "}
                of this room.
              </p>
            </div>

          </Card>
        </div>
      </main>
    </div>
  );
}

export default CreateRoom;
