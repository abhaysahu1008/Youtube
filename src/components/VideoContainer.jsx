import React, { useEffect, useState } from "react";
import { Youtube_Video_Api } from "../utils/constants";
import VideoCard, { AdVideoCard } from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
      const res = await fetch(Youtube_Video_Api);
      const data = await res.json();
      setVideos(data?.items || []);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {videos[0] && <AdVideoCard info={videos[0]} />}

      {videos.slice(1).map((video) => {
        const id = typeof video.id === "string" ? video.id : video.id.videoId;

        return (
          <Link to={`/watch?v=${id}`} key={id}>
            <VideoCard info={video} />
          </Link>
        );
      })}
    </div>
  );
};

export default VideoContainer;
