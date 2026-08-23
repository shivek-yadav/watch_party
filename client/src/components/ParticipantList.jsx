import ParticipantCard from "./ParticipantCard";

function ParticipantList({ participants = [] }) {
  return (
    <div className="p-3 space-y-2">
      {participants.map((participant) => (
        <ParticipantCard
          key={participant._id}
          participant={{
            ...participant,
            role:
              participant.role === "host"
                ? "Host"
                : participant.role === "moderator"
                  ? "Moderator"
                  : "Participant",
            isHost: participant.role === "host",
          }}
        />
      ))}
    </div>
  );
}

export default ParticipantList;
