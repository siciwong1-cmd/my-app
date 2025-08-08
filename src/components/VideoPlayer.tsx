"use client";

import ReactPlayer from "react-player";

export default function VideoPlayer() {
  return (
    <div className="aspect-w-16 aspect-h-9">
      <ReactPlayer
        url="https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4"
        controls
        width="100%"
        height="100%"
      />
    </div>
  );
}