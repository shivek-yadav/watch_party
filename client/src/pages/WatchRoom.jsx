import {
  Copy,
  LogOut,
  Settings,
  Users,
  Shield,
} from "lucide-react";

import {
  Link,
  useLocation,
  useParams,
} from "react-router-dom";

import { useEffect, useState } from "react";

import { getRoom } from "../lib/api";
import { socket } from "../lib/socket";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import VideoInput from "../components/VideoInput";
import YouTubePlayer from "../components/YouTubePlayer";
import PlaybackControls from "../components/PlaybackControls";
import ParticipantList from "../components/ParticipantList";

function WatchRoom() {
  const { roomId } = useParams();
  const location = useLocation();

  // ==========================================
  // PARTICIPANT
  // ==========================================

  const storedParticipant = sessionStorage.getItem(
    "watchPartyParticipant"
  );

  const participant =
    location.state?.participant ||
    (storedParticipant
      ? JSON.parse(storedParticipant)
      : null);

  // ==========================================
  // STATE
  // ==========================================

  const [room, setRoom] = useState(null);
  const [videoId, setVideoId] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // LOAD ROOM
  // ==========================================

  const loadRoom = async () => {
    try {
      setError("");

      const result = await getRoom(roomId);

      const roomData = result.data.room;
      const participantData = result.data.participants;

      setRoom(roomData);
      setParticipants(participantData);

      if (roomData?.videoId) {
        console.log(
          "VIDEO FROM DATABASE:",
          roomData.videoId
        );

        setVideoId(roomData.videoId);
      }
    } catch (error) {
      console.error("Load room error:", error);

      setError(
        error.message || "Failed to load room"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    if (!roomId) return;

    loadRoom();
  }, [roomId]);

  // ==========================================
  // LOCAL VIDEO CHANGE
  // ==========================================

  const handleVideoChange = (newVideoId) => {
    if (!newVideoId) return;

    console.log(
      "SELECTED VIDEO:",
      newVideoId
    );

    setVideoId(newVideoId);

    if (!socket.connected) {
      console.log(
        "Socket not connected. Cannot broadcast video."
      );

      return;
    }

    socket.emit("change-video", {
      roomId,
      participantId: participant?.id,
      videoId: newVideoId,
    });
  };

  // ==========================================
  // ROOM STATE FROM SERVER
  // ==========================================

  const handleRoomState = ({
    videoId: serverVideoId,
  }) => {
    console.log(
      "ROOM STATE RECEIVED:",
      serverVideoId
    );

    if (serverVideoId) {
      setVideoId(serverVideoId);
    }
  };

  // ==========================================
  // REMOTE VIDEO CHANGE
  // ==========================================

  const handleRemoteVideoChange = ({
    videoId: remoteVideoId,
  }) => {
    console.log(
      "REMOTE VIDEO RECEIVED:",
      remoteVideoId
    );

    if (!remoteVideoId) return;

    setVideoId(remoteVideoId);
  };

  // ==========================================
  // SOCKET
  // ==========================================

  useEffect(() => {
    if (!roomId || !participant?.id) {
      console.log(
        "Socket waiting for participant...",
        {
          roomId,
          participant,
        }
      );

      return;
    }

    console.log("Connecting socket...", {
      roomId,
      participantId: participant.id,
    });

    socket.connect();

    // ========================================
    // CONNECT
    // ========================================

    const handleConnect = () => {
      console.log(
        "SOCKET CONNECTED:",
        socket.id
      );

      socket.emit("join-room", {
        roomId,
        participantId: participant.id,
      });
    };

    // ========================================
    // PARTICIPANT JOINED
    // ========================================

    const handleParticipantJoined = (data) => {
      console.log(
        "PARTICIPANT JOINED:",
        data
      );

      loadRoom();
    };

    // ========================================
    // PARTICIPANT LEFT
    // ========================================

    const handleParticipantLeft = (data) => {
      console.log(
        "PARTICIPANT LEFT:",
        data
      );

      loadRoom();
    };

    // ========================================
    // REGISTER SOCKET EVENTS
    // ========================================

    socket.on(
      "connect",
      handleConnect
    );

    socket.on(
      "room-state",
      handleRoomState
    );

    socket.on(
      "participant-joined",
      handleParticipantJoined
    );

    socket.on(
      "participant-left",
      handleParticipantLeft
    );

    socket.on(
      "change-video",
      handleRemoteVideoChange
    );

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      socket.off(
        "connect",
        handleConnect
      );

      socket.off(
        "room-state",
        handleRoomState
      );

      socket.off(
        "participant-joined",
        handleParticipantJoined
      );

      socket.off(
        "participant-left",
        handleParticipantLeft
      );

      socket.off(
        "change-video",
        handleRemoteVideoChange
      );

      if (socket.connected) {
        socket.emit("leave-room", {
          roomId,
          participantId: participant.id,
        });

        socket.disconnect();
      }
    };
  }, [roomId, participant]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        <div className="text-center">

          <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />

          <p className="text-white/50">
            Loading room...
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-red-500/10 flex items-center justify-center">

            <Shield
              size={28}
              className="text-red-400"
            />

          </div>

          <h1 className="text-xl font-semibold mb-2">
            Unable to load room
          </h1>

          <p className="text-red-400 text-sm mb-6">
            {error}
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HEADER */}

      <header className="border-b border-white/10 bg-black/70 backdrop-blur-md">

        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center">

              <span className="font-bold">
                W
              </span>

            </div>

            <span className="text-xl font-bold">
              Watch
              <span className="text-purple-500">
                Party
              </span>
            </span>

          </Link>

          <div className="flex items-center gap-3">

            {/* ROOM CODE */}

            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10">

              <span className="text-xs text-white/40">
                ROOM
              </span>

              <span className="font-mono font-semibold">
                {room?.roomCode || "------"}
              </span>

              <button
                type="button"
                className="text-white/40 hover:text-white transition"
                title="Copy room code"
                onClick={() => {
                  if (room?.roomCode) {
                    navigator.clipboard.writeText(
                      room.roomCode
                    );
                  }
                }}
              >
                <Copy size={16} />
              </button>

            </div>

            {/* ONLINE */}

            <Button
              variant="secondary"
              className="flex items-center gap-2"
            >
              <Users size={16} />

              <span className="hidden sm:inline">
                {participants.length} Online
              </span>
            </Button>

            {/* LEAVE */}

            <Link to="/">

              <Button
                variant="outline"
                className="flex items-center gap-2"
              >
                <LogOut size={16} />

                <span className="hidden sm:inline">
                  Leave
                </span>
              </Button>

            </Link>

          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="max-w-[1600px] mx-auto px-6 py-6">

        <div className="grid xl:grid-cols-[1fr_340px] gap-6">

          {/* LEFT */}

          <section className="min-w-0 space-y-5">

            {/* PLAYER */}

            <Card className="p-3">

              <YouTubePlayer
                videoId={videoId}
              />

            </Card>

            {/* VIDEO INPUT */}

            <Card className="p-4">

              <VideoInput
                videoId={videoId}
                setVideoId={handleVideoChange}
              />

            </Card>

            {/* PLAYBACK */}

            <Card className="p-4">

              <PlaybackControls />

            </Card>

          </section>

          {/* RIGHT */}

          <aside className="space-y-5">

            {/* PARTICIPANTS */}

            <Card className="overflow-hidden">

              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Users
                    size={18}
                    className="text-purple-400"
                  />

                  <h2 className="font-semibold">
                    Participants
                  </h2>

                </div>

                <span className="text-sm text-white/40">
                  {participants.length}
                </span>

              </div>

              <ParticipantList
                participants={participants}
              />

            </Card>

            {/* HOST CONTROLS */}

            <Card className="p-5">

              <div className="flex items-center gap-2 mb-5">

                <Shield
                  size={18}
                  className="text-purple-400"
                />

                <div>

                  <h2 className="font-semibold">
                    Host Controls
                  </h2>

                  <p className="text-sm text-white/40 mt-1">
                    {participant?.name || "Host"}
                  </p>

                </div>

              </div>

              <div className="space-y-3">

                <Button
                  variant="secondary"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Settings size={16} />
                  Manage Roles
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                >
                  Room Settings
                </Button>

              </div>

            </Card>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default WatchRoom;
