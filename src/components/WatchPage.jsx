import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import { COMMENTS_API, GetVideoByIdApi } from "../utils/constants";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const [video, setVideo] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const videoId = searchParams.get("v");

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  useEffect(() => {
    const fetchVideo = async () => {
      if (!videoId) return;
      try {
        const res = await fetch(GetVideoByIdApi(videoId));
        const data = await res.json();
        // console.log(data);

        setVideo(data?.items?.[0] || null);
        console.log("Video data:", data);
      } catch (error) {
        console.error("Error fetching video:", error);
      }
    };

    fetchVideo();
  }, [videoId]);

  if (!video) {
    return null;
  }

  return (
    <div className="p-4 flex gap-4">
      {/* LEFT: 75% */}
      <div className="w-[75%]">
        {/* VIDEO */}
        <div className="relative pt-[56.25%]">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-xl"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={video.snippet.title}
            frameBorder="0"
            allowFullScreen
          />
        </div>

        {/* INFO */}
        <h1 className="mt-4 text-xl font-semibold">{video.snippet.title}</h1>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm text-gray-600">{video.snippet.channelTitle}</p>

          <button className="bg-black text-white px-4 py-2 rounded-full text-sm">
            Subscribe
          </button>
        </div>

        <div className="mt-2 text-sm text-gray-600">
          {video.statistics.viewCount} views
        </div>

        {/* DESCRIPTION */}
        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-sm">
          <p className={showFullDesc ? "" : "line-clamp-4"}>
            {video.snippet.description}
          </p>

          {video.snippet.description.length > 200 && (
            <button
              onClick={() => setShowFullDesc(!showFullDesc)}
              className="mt-1 text-sm font-medium text-blue-600 hover:underline"
            >
              {showFullDesc ? "Show less" : "See more"}
            </button>
          )}
        </div>

        <CommentsContainer />
      </div>

      {/* RIGHT: 25% */}
      <div className="w-[25%]">
        {/* Placeholder for Live Chat / Suggestions */}
        <LiveChat />
      </div>
    </div>
  );
};

export default WatchPage;
