import { Crown, Shield, User } from "lucide-react";

function ParticipantCard({ participant }) {
  const icons = {
    Host: Crown,
    Moderator: Shield,
    Participant: User,
  };

  const Icon = icons[participant.role] || User;

  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center">
          <Icon size={17} />
        </div>

        <div>
          <p className="text-sm font-medium">
            {participant.name}
          </p>

          <p className="text-xs text-white/40">
            {participant.role}
          </p>
        </div>
      </div>

      <span className="w-2 h-2 rounded-full bg-green-500" />
    </div>
  );
}

export default ParticipantCard;
