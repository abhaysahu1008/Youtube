import React from "react";
import Comment from "./Comment";

const commentsData = [
  {
    name: "Abhay Sahu",
    text: " Hello Bhaisaab",
    replies: [
      {
        name: "Abhay Sahu",
        text: " Hello Bhaisaab",
      },
    ],
  },
  {
    name: "Abhay Sahu",
    text: " Hello Bhaisaab",

    replies: [
      {
        name: "Abhay Sahu",
        text: " Hello Bhaisaab",
      },
    ],
  },
  {
    name: "Abhay Sahu",
    text: " Hello Bhaisaab",
    replies: [],
  },
  {
    name: "Abhay Sahu",
    text: " Hello Bhaisaab",
    replies: [
      {
        name: "Abhay Sahu",
        text: " Hello Bhaisaab",
      },
      {
        name: "Abhay Sahu",
        text: " Hello Bhaisaab",
        replies: [
          {
            name: "Abhay Sahu",
            text: " Hello Bhaisaab",
          },
        ],
      },
    ],
  },
];

console.log(commentsData[0]);

const CommentsList = ({ comments }) => {
  if (!comments || comments.length === 0) return null;

  return (
    <div className="space-y-3">
      {comments.map((comment, index) => (
        <div key={comment.name + index}>
          <Comment data={comment} />

          {/* Replies */}
          {comment.replies?.length > 0 && (
            <div className="ml-8 border-l border-gray-300 pl-4 mt-2">
              <CommentsList comments={comment.replies} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const CommentsContainer = () => {
  return (
    <div>
      <h1 className="font-bold text-xl">Comments:</h1>
      <CommentsList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;
