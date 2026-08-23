import Participant from "../models/Participant.js";
import Room from "../models/Room.js";

const setupRoomSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // ==========================================
    // PERMISSION HELPER
    // ==========================================

    const canControlPlayback = (role) => {
      return role === "host" || role === "moderator";
    };

    // ==========================================
    // FIND + VALIDATE PARTICIPANT
    // ==========================================

    const getAuthorizedParticipant = async (
      participantId,
      roomId
    ) => {
      if (!participantId || !roomId) {
        return null;
      }

      const participant =
        await Participant.findById(participantId);

      if (!participant) {
        return null;
      }

      // Make sure participant actually belongs
      // to the room they are trying to control.
      if (
        participant.roomId.toString() !==
        roomId.toString()
      ) {
        return null;
      }

      return participant;
    };

    // ==========================================
    // JOIN ROOM
    // ==========================================

    socket.on(
  "join-room",
  async ({ roomId, participantId }) => {
    try {
      if (!roomId || !participantId) {
        return;
      }

      const participant =
        await Participant.findById(participantId);

      if (!participant) {
        return;
      }

      if (
        participant.roomId.toString() !==
        roomId.toString()
      ) {
        return;
      }

      socket.join(roomId);

      await Participant.findByIdAndUpdate(
        participantId,
        {
          socketId: socket.id,
          isOnline: true,
        },
        { new: true }
      );

      console.log(
        `Participant ${participant.name} joined room ${roomId}`
      );

      // Notify existing users
      socket.to(roomId).emit(
        "participant-joined",
        {
          participantId: participant._id,
          name: participant.name,
          role: participant.role,
        }
      );

      // Get current room state
      const room = await Room.findById(roomId);

      // Send current video directly to the newly joined user
      socket.emit("room-state", {
        videoId: room?.videoId || null,
      });

    } catch (error) {
      console.error(
        "Socket join error:",
        error
      );
    }
  }
);

    // ==========================================
    // LEAVE ROOM
    // ==========================================

    socket.on(
      "leave-room",
      async ({ roomId, participantId }) => {
        try {
          if (!roomId || !participantId) {
            return;
          }

          socket.leave(roomId);

          await Participant.findByIdAndUpdate(
            participantId,
            {
              socketId: null,
              isOnline: false,
            }
          );

          console.log(
            `Participant ${participantId} left room ${roomId}`
          );

          socket.to(roomId).emit(
            "participant-left",
            {
              participantId,
            }
          );
        } catch (error) {
          console.error(
            "Socket leave error:",
            error
          );
        }
      }
    );

    // ==========================================
    // CHANGE VIDEO
    // HOST + MODERATOR ONLY
    // ==========================================

    socket.on(
      "change-video",
      async ({
        roomId,
        participantId,
        videoId,
      }) => {
        try {
          console.log(
            "CHANGE VIDEO REQUEST:",
            {
              roomId,
              participantId,
              videoId,
            }
          );

          if (!roomId || !participantId || !videoId) {
            return;
          }

          const participant =
            await getAuthorizedParticipant(
              participantId,
              roomId
            );

          if (!participant) {
            return;
          }

          if (
            !canControlPlayback(
              participant.role
            )
          ) {
            console.log(
              `CHANGE VIDEO DENIED: ${participant.name} (${participant.role})`
            );

            socket.emit(
              "permission-denied",
              {
                action: "change-video",
                message:
                  "You do not have video control permission",
              }
            );

            return;
          }

          const room =
            await Room.findById(roomId);

          if (!room) {
            return;
          }

          room.videoId = videoId;

          await room.save();

          console.log(
            `VIDEO CHANGED BY ${participant.name}: ${videoId}`
          );

          socket.to(roomId).emit(
            "change-video",
            {
              videoId,
            }
          );
        } catch (error) {
          console.error(
            "Change video error:",
            error
          );
        }
      }
    );

    // ==========================================
    // PLAY VIDEO
    // HOST + MODERATOR ONLY
    // ==========================================

    socket.on(
      "play-video",
      async ({
        roomId,
        participantId,
        currentTime,
      }) => {
        try {
          const participant =
            await getAuthorizedParticipant(
              participantId,
              roomId
            );

          if (!participant) {
            return;
          }

          if (
            !canControlPlayback(
              participant.role
            )
          ) {
            console.log(
              `PLAY DENIED: ${participant.name} (${participant.role})`
            );

            socket.emit(
              "permission-denied",
              {
                action: "play-video",
                message:
                  "You do not have playback permission",
              }
            );

            return;
          }

          console.log(
            `PLAY ALLOWED: ${participant.name}`
          );

          socket.to(roomId).emit(
            "play-video",
            {
              currentTime,
            }
          );
        } catch (error) {
          console.error(
            "Play video error:",
            error
          );
        }
      }
    );

    // ==========================================
    // PAUSE VIDEO
    // HOST + MODERATOR ONLY
    // ==========================================

    socket.on(
      "pause-video",
      async ({
        roomId,
        participantId,
        currentTime,
      }) => {
        try {
          const participant =
            await getAuthorizedParticipant(
              participantId,
              roomId
            );

          if (!participant) {
            return;
          }

          if (
            !canControlPlayback(
              participant.role
            )
          ) {
            console.log(
              `PAUSE DENIED: ${participant.name} (${participant.role})`
            );

            socket.emit(
              "permission-denied",
              {
                action: "pause-video",
                message:
                  "You do not have playback permission",
              }
            );

            return;
          }

          console.log(
            `PAUSE ALLOWED: ${participant.name}`
          );

          socket.to(roomId).emit(
            "pause-video",
            {
              currentTime,
            }
          );
        } catch (error) {
          console.error(
            "Pause video error:",
            error
          );
        }
      }
    );

    // ==========================================
    // SEEK VIDEO
    // HOST + MODERATOR ONLY
    // ==========================================

    socket.on(
      "seek-video",
      async ({
        roomId,
        participantId,
        currentTime,
      }) => {
        try {
          const participant =
            await getAuthorizedParticipant(
              participantId,
              roomId
            );

          if (!participant) {
            return;
          }

          if (
            !canControlPlayback(
              participant.role
            )
          ) {
            console.log(
              `SEEK DENIED: ${participant.name} (${participant.role})`
            );

            socket.emit(
              "permission-denied",
              {
                action: "seek-video",
                message:
                  "You do not have playback permission",
              }
            );

            return;
          }

          console.log(
            `SEEK ALLOWED: ${participant.name}`
          );

          socket.to(roomId).emit(
            "seek-video",
            {
              currentTime,
            }
          );
        } catch (error) {
          console.error(
            "Seek video error:",
            error
          );
        }
      }
    );

    // ==========================================
    // DISCONNECT
    // ==========================================

    socket.on(
      "disconnect",
      async () => {
        try {
          console.log(
            "Socket disconnected:",
            socket.id
          );

          const participant =
            await Participant.findOne({
              socketId: socket.id,
            });

          if (!participant) {
            return;
          }

          participant.socketId = null;
          participant.isOnline = false;

          await participant.save();

          if (participant.roomId) {
            socket
              .to(
                participant.roomId.toString()
              )
              .emit(
                "participant-left",
                {
                  participantId:
                    participant._id,
                }
              );
          }
        } catch (error) {
          console.error(
            "Socket disconnect error:",
            error
          );
        }
      }
    );
  });
};

export default setupRoomSocket;
