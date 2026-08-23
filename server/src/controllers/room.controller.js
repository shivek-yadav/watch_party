import Room from "../models/Room.js";
import Participant from "../models/Participant.js";

const generateRoomCode = () => {
  return Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();
};

export const createRoom = async (req, res) => {
  try {
    const { name, roomName } = req.body ||{};

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    let roomCode;

    // Make sure the generated code is unique
    do {
      roomCode = generateRoomCode();
    } while (await Room.findOne({ roomCode }));

    // Create room
    const room = await Room.create({
      roomCode,
      roomName: roomName || "Watch Party",
    });

    // Create host
    const host = await Participant.create({
      name,
      role: "host",
      roomId: room._id,
    });

    // Connect host with room
    room.hostId = host._id;
    await room.save();

    res.status(201).json({
      success: true,
      message: "Room created successfully",
      data: {
        roomId: room._id,
        roomCode: room.roomCode,
        roomName: room.roomName,
        host: {
          id: host._id,
          name: host.name,
          role: host.role,
        },
      },
    });
  } catch (error) {
    console.error("Create room error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create room",
    });
  }
};
//  Controler api
export const joinRoom = async (req, res) => {
  try {
    const { name, roomCode } = req.body || {};

    if (!name || !roomCode) {
      return res.status(400).json({
        success: false,
        message: "Name and room code are required",
      });
    }

    const room = await Room.findOne({
      roomCode: roomCode.toUpperCase(),
      isActive: true,
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found or inactive",
      });
    }

    const participant = await Participant.create({
      name,
      role: "participant",
      roomId: room._id,
    });

    res.status(200).json({
      success: true,
      message: "Joined room successfully",
      data: {
        roomId: room._id,
        roomCode: room.roomCode,
        roomName: room.roomName,
        participant: {
          id: participant._id,
          name: participant.name,
          role: participant.role,
        },
      },
    });
  } catch (error) {
    console.error("Join room error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to join room",
    });
  }
};
// join rooms
export const getRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    const participants = await Participant.find({
      roomId: room._id,
    }).select("name role socketId isOnline createdAt");

    res.status(200).json({
      success: true,
      data: {
        room: {
          id: room._id,
          roomCode: room.roomCode,
          roomName: room.roomName,
          videoId: room.videoId,
          isActive: room.isActive,
        },
        participants,
      },
    });
  } catch (error) {
    console.error("Get room error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to get room",
    });
  }
};
