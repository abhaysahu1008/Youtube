import React from "react";

const VideoCard = ({ info }) => {
  const { snippet } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="cursor-pointer hover:bg-orange-50 p-3 rounded-xl">
      {/* Thumbnail */}
      <img
        className="w-full rounded-xl object-cover h-[175px]"
        src={thumbnails.medium.url}
        alt={title}
      />

      {/* Info */}
      <div className="mt-3">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">
          {title}
        </h3>

        <p className="mt-1 text-sm text-gray-600">{channelTitle}</p>
      </div>
    </div>
  );
};

export const AdVideoCard = ({ info }) => {
  return (
    <div className="p-1 m-2 border border-red-500 relative">
      <VideoCard info={info} />
      <span className="absolute top-56 right-2">Ad</span>
    </div>
  );
};

export default VideoCard;
