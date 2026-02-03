import React from "react";
import ShareIcon from "../icons/ShareIcon";

interface CardProps {
  title: string;
  link: string;
  type: "twitter" | "youtube";
}

const Card = ({ title, link, type }: CardProps) => {
  return (
    <div className="bg-white shadow-b-md border border-slate-100 max-w-96  p-4">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <ShareIcon size="sm" />
          <span className="text-lg font-medium">{title}</span>
        </div>
        <div className="flex gap-2 items-center">
          <ShareIcon />
          <div>
            <a href={link} target="_blank">
              <ShareIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-4 max-h-96 h-fit overflow-y-scroll">
        {type === "youtube" ? (
          <iframe
            className="w-full aspect-video"
            src={link.replace("watch?v=", "embed/")}
            // src="https://www.youtube.com/embed/xB60P7ybtP8?si=L3iLXuRDc0p2gyFE"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        ) : (
          <blockquote className="twitter-tweet">
            <a
              // href="https://twitter.com/swapnakpanda/status/2017994993752027620?ref_src=twsrc%5Etfw"
              href={link.replace("x.com", "twitter.com")}
            ></a>
          </blockquote>
        )}
      </div>
    </div>
  );
};

export default Card;
