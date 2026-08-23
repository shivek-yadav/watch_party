import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import Button from "./ui/Button";

function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center">
            <Play size={18} fill="currentColor" />
          </div>

          <span className="text-xl font-bold">
            Watch<span className="text-purple-500">Party</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-white transition">
            How It Works
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link to="/join-room">
            <Button variant="secondary">
              Join Room
            </Button>
          </Link>

          <Link to="/create-room">
            <Button>
              Create Room
            </Button>
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
