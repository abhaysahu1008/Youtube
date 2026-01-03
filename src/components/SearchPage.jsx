import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { GOOGLE_API_KEY } from "../utils/constants";

const SearchPage = () => {
  const { query } = useParams();
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    if (!query) return;

    fetchVideos(query);
  }, [query]);

  const fetchVideos = async (q) => {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&type=video&q=${q}&key=${GOOGLE_API_KEY}`
    );
    const data = await res.json();
    setVideos(data.items || []);
  };

  console.log(videos);
  return (
    <div className="p-4">
      {videos.map((video) => (
        <Link to={`/watch?v=${video.id.videoId}`} key={video.id.videoId}>
          <div className="flex gap-4 mb-4">
            <img src={video.snippet.thumbnails.medium.url} alt="video" />
            <div>
              <h3>{video.snippet.title}</h3>
              <p>{video.snippet.channelTitle}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchPage;
