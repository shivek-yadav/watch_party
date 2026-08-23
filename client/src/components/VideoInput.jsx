import { useState } from "react";
import { Link2 } from "lucide-react";

import Button from "./ui/Button";
import Input from "./ui/Input";

function VideoInput({ videoId, setVideoId }) {
  const [url, setUrl] = useState("");

  const extractVideoId = (value) => {
    const input = value.trim();

    if (!input) {
      return null;
    }

    try {
      const parsedUrl = new URL(
        input.startsWith("http")
          ? input
          : `https://${input}`
      );

      const hostname = parsedUrl.hostname.replace(
        "www.",
        ""
      );

      // youtube.com/watch?v=VIDEO_ID
      if (hostname === "youtube.com") {
        const watchId = parsedUrl.searchParams.get("v");

        if (watchId) {
          return watchId;
        }

        // youtube.com/shorts/VIDEO_ID
        if (parsedUrl.pathname.startsWith("/shorts/")) {
          return parsedUrl.pathname
            .split("/")[2]
            ?.split("?")[0];
        }

        // youtube.com/embed/VIDEO_ID
        if (parsedUrl.pathname.startsWith("/embed/")) {
          return parsedUrl.pathname
            .split("/")[2]
            ?.split("?")[0];
        }
      }

      // youtu.be/VIDEO_ID
      if (hostname === "youtu.be") {
        return parsedUrl.pathname
          .split("/")[1]
          ?.split("?")[0];
      }

      return null;
    } catch (error) {
      console.error(
        "YouTube URL parsing error:",
        error
      );

      return null;
    }
  };

  const handleChangeVideo = () => {
    const id = extractVideoId(url);

    console.log("Entered URL:", url);
    console.log("Extracted Video ID:", id);

    if (!id) {
      alert(
        "Please enter a valid YouTube URL.\n\nExample:\nhttps://www.youtube.com/watch?v=dQw4w9WgXcQ"
      );
      return;
    }

    setVideoId(id);

    setUrl("");
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">

      <div className="flex-1">
        <Input
          placeholder="Paste YouTube video URL..."
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
          }}
        />
      </div>

      <Button
        type="button"
        onClick={handleChangeVideo}
        className="flex items-center justify-center gap-2"
      >
        <Link2 size={17} />
        Change Video
      </Button>

    </div>
  );
}

export default VideoInput;
