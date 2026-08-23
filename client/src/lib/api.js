const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const createRoom = async (data) => {
  const response = await fetch(`${API_URL}/rooms`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create room");
  }

  return result;
};

export const joinRoom = async (data) => {
  const response = await fetch(`${API_URL}/rooms/join`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to join room");
  }

  return result;
};

export const getRoom = async (roomId) => {
  const response = await fetch(`${API_URL}/rooms/${roomId}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to get room"
    );
  }

  return result;
};
