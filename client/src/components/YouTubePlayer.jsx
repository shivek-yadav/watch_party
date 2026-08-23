import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useLocation,
  useParams,
} from "react-router-dom";

import { socket } from "../lib/socket";

function YouTubePlayer({ videoId }) {
  const { roomId } = useParams();
  const location = useLocation();

  // ==========================================
  // PARTICIPANT
  // ==========================================

  const storedParticipant =
    sessionStorage.getItem(
      "watchPartyParticipant"
    );

  const participant =
    location.state?.participant ||
    (storedParticipant
      ? JSON.parse(storedParticipant)
      : null);

  const participantId = participant?.id;

  // ==========================================
  // PLAYER REFS
  // ==========================================

  const playerRef = useRef(null);
  const containerRef = useRef(null);

  // Prevent remote actions from being sent
  // back to the server again
  const remoteActionRef = useRef(false);

  // ==========================================
  // PLAYER STATE
  // ==========================================

  const [playerReady, setPlayerReady] =
    useState(false);

  // ==========================================
  // LOAD VIDEO WHEN videoId CHANGES
  // ==========================================

  useEffect(() => {
    if (
      !playerRef.current ||
      !playerReady ||
      !videoId
    ) {
      return;
    }

    console.log(
      "LOADING VIDEO:",
      videoId
    );

    playerRef.current.loadVideoById(
      videoId
    );
  }, [videoId, playerReady]);

  // ==========================================
  // LOAD YOUTUBE IFRAME API
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const createPlayer = () => {
      if (
        !isMounted ||
        !containerRef.current ||
        playerRef.current
      ) {
        return;
      }

      playerRef.current =
        new window.YT.Player(
          containerRef.current,
          {
            width: "100%",
            height: "100%",

            videoId: videoId || "",

            playerVars: {
              autoplay: 0,
              controls: 1,
              modestbranding: 1,
              rel: 0,
              enablejsapi: 1,
            },

            events: {
              onReady: () => {
                console.log(
                  "YOUTUBE PLAYER READY"
                );

                setPlayerReady(true);
              },

              onStateChange:
                handlePlayerStateChange,
            },
          }
        );
    };

    // API already loaded
    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript =
        document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]'
        );

      if (!existingScript) {
        const script =
          document.createElement("script");

        script.src =
          "https://www.youtube.com/iframe_api";

        script.async = true;

        document.body.appendChild(script);
      }

      window.onYouTubeIframeAPIReady =
        createPlayer;
    }

    return () => {
      isMounted = false;

      if (
        window.onYouTubeIframeAPIReady ===
        createPlayer
      ) {
        window.onYouTubeIframeAPIReady =
          null;
      }

      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (error) {
          console.error(
            "YouTube destroy error:",
            error
          );
        }

        playerRef.current = null;
      }

      setPlayerReady(false);
    };
  }, []);

  // ==========================================
  // LOCAL YOUTUBE PLAYER STATE
  // ==========================================

  const handlePlayerStateChange = (
    event
  ) => {
    if (!playerRef.current) {
      return;
    }

    // Ignore state changes caused by
    // remote Socket.IO actions
    if (remoteActionRef.current) {
      remoteActionRef.current = false;
      return;
    }

    const currentTime =
      playerRef.current.getCurrentTime();

    // ----------------------------------------
    // PLAY
    // ----------------------------------------

    if (
      event.data ===
      window.YT.PlayerState.PLAYING
    ) {
      if (!roomId || !participantId) {
        return;
      }

      console.log(
        "LOCAL PLAY:",
        currentTime
      );

      socket.emit("play-video", {
        roomId,
        participantId,
        currentTime,
      });
    }

    // ----------------------------------------
    // PAUSE
    // ----------------------------------------

    if (
      event.data ===
      window.YT.PlayerState.PAUSED
    ) {
      if (!roomId || !participantId) {
        return;
      }

      console.log(
        "LOCAL PAUSE:",
        currentTime
      );

      socket.emit("pause-video", {
        roomId,
        participantId,
        currentTime,
      });
    }
  };

  // ==========================================
  // SOCKET EVENTS
  // ==========================================

  useEffect(() => {
    if (!roomId) {
      return;
    }

    // ========================================
    // REMOTE VIDEO CHANGE
    // ========================================

    const handleRemoteVideoChange = ({
      videoId: newVideoId,
    }) => {
      console.log(
        "REMOTE VIDEO RECEIVED:",
        newVideoId
      );

      // The actual videoId state is owned
      // by WatchRoom.
      //
      // WatchRoom already listens for
      // change-video and updates its state.
      //
      // We don't call setVideoId here because
      // this component doesn't own that state.
    };

    // ========================================
    // REMOTE PLAY
    // ========================================

    const handleRemotePlay = ({
      currentTime,
    }) => {
      if (!playerRef.current) {
        return;
      }

      console.log(
        "REMOTE PLAY:",
        currentTime
      );

      remoteActionRef.current = true;

      playerRef.current.seekTo(
        currentTime,
        true
      );

      playerRef.current.playVideo();
    };

    // ========================================
    // REMOTE PAUSE
    // ========================================

    const handleRemotePause = ({
      currentTime,
    }) => {
      if (!playerRef.current) {
        return;
      }

      console.log(
        "REMOTE PAUSE:",
        currentTime
      );

      remoteActionRef.current = true;

      playerRef.current.seekTo(
        currentTime,
        true
      );

      playerRef.current.pauseVideo();
    };

    // ========================================
    // REMOTE SEEK
    // ========================================

    const handleRemoteSeek = ({
      currentTime,
    }) => {
      if (!playerRef.current) {
        return;
      }

      console.log(
        "REMOTE SEEK:",
        currentTime
      );

      remoteActionRef.current = true;

      playerRef.current.seekTo(
        currentTime,
        true
      );
    };

    // ========================================
    // REGISTER
    // ========================================

    socket.on(
      "change-video",
      handleRemoteVideoChange
    );

    socket.on(
      "play-video",
      handleRemotePlay
    );

    socket.on(
      "pause-video",
      handleRemotePause
    );

    socket.on(
      "seek-video",
      handleRemoteSeek
    );

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      socket.off(
        "change-video",
        handleRemoteVideoChange
      );

      socket.off(
        "play-video",
        handleRemotePlay
      );

      socket.off(
        "pause-video",
        handleRemotePause
      );

      socket.off(
        "seek-video",
        handleRemoteSeek
      );
    };
  }, [roomId]);

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">

      {/* Loading Overlay */}

      {!playerReady && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-purple-900/40 via-black to-pink-900/20">

          <div className="text-center">

            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-600 flex items-center justify-center">

              <span className="text-2xl">
                ▶
              </span>

            </div>

            <p className="text-white/60">
              Loading YouTube Player...
            </p>

          </div>

        </div>
      )}

      {/* YouTube IFrame */}

      <div
        ref={containerRef}
        className="w-full h-full"
      />

    </div>
  );
}

export default YouTubePlayer;
