export const GOOGLE_API_KEY = "AIzaSyAZTKibgH9V1xqYYFp6kAt4zwOQpnHYNoE";

export const Youtube_Video_Api = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=&key=${GOOGLE_API_KEY}`;

export const GetVideoByIdApi = (id) =>
  `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${id}&key=${GOOGLE_API_KEY}`;

export const COMMENTS_API = (videoId) =>
  `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&maxResults=20&key=${GOOGLE_API_KEY}`;

export const Search_Suggestion_Api =
  "https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=";
