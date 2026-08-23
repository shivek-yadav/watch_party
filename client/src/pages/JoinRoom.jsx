import { LogIn, ArrowLeft, Link2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { joinRoom } from "../lib/api";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";

function JoinRoom() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleJoinRoom = async (event) => {
    event.preventDefault();

    setError("");

    if (!name.trim() || !roomCode.trim()) {
      setError("Name and room code are required");
      return;
    }

    try {
      setLoading(true);

      const result = await joinRoom({
        name: name.trim(),
        roomCode: roomCode.trim(),
      });

      const {
        roomId,
        roomCode: joinedRoomCode,
        participant,
      } = result.data;

      sessionStorage.setItem(
        "watchPartyParticipant",
        JSON.stringify(participant)
      );

      sessionStorage.setItem(
        "watchPartyRoomId",
        roomId
      );

      navigate(`/room/${roomId}`, {
        state: {
          roomCode: joinedRoomCode,
          participant,
        },
      });
    } catch (error) {
      setError(
        error.message || "Failed to join room"
      );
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
                <LogIn size={26} />
              </div>

              <h1 className="text-3xl font-bold">
                Join a Room
              </h1>

              <p className="mt-3 text-white/50">
                Enter the room code and start watching together.
              </p>

            </div>

            <form
              onSubmit={handleJoinRoom}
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
                label="Room Code"
                placeholder="Enter room code"
                value={roomCode}
                onChange={(event) =>
                  setRoomCode(
                    event.target.value.toUpperCase()
                  )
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
                {loading
                  ? "Joining..."
                  : "Join Room"}

                {!loading && (
                  <LogIn size={18} />
                )}
              </Button>

            </form>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex gap-3">

              <Link2
                size={18}
                className="text-purple-400 shrink-0 mt-0.5"
              />

              <p className="text-sm text-white/50">
                Ask the host for the room code or invite
                link to join their watch party.
              </p>

            </div>

          </Card>

        </div>
      </main>
    </div>
  );
}

export default JoinRoom;
