import React, { useRef, useState } from "react";
import CrossIcon from "../icons/CrossIcon";
import Button from "./ui/Button";
import Input from "./Inputs";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useContent } from "../hooks/useContent";

enum ContentType {
  Youtube = "youtube",
  Twitter = "twitter",
}

const CreateContentModal = ({ open, onClose }) => {
  const titleRef = useRef("");
  const linkRef = useRef("");

  const [type, setType] = useState(ContentType.Youtube);
  const {refresh} = useContent();

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    await axios
      .post(
        `${BACKEND_URL}/content`,
        {
          link,
          title,
          type,
        },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        },
      )
      .then((res) => {
        console.log(res);
        refresh()
        onClose();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div>
      {open && (
        <div className="w-screen h-screen bg-slate-100 fixed top-0 left-0 opacity-70  flex justify-center items-center">
          <div className="w-96 p-6 flex flex-col justify-center items-center bg-white opacity-100  rounded ">
            <div className="flex justify-end mb-4 w-full">
              <div onClick={onClose} className="cursor-pointer">
                <CrossIcon />
              </div>
            </div>
            <div className="flex flex-col gap-2 items-start w-full">
              <Input reference={titleRef} placeholder="Title" label="Title" />
              <Input reference={linkRef} placeholder="Link" label="Link" />
            </div>
            <div className="w-full flex items-center gap-4  justify-center m-2">
              <Button
                text="Youtube"
                variant={type === ContentType.Youtube ? "primary" : "secondary"}
                onClick={() => {
                  setType(ContentType.Youtube);
                }}
                size="sm"
                fullWidth={true}
              />
              <Button
                text="Twitter"
                variant={type === ContentType.Twitter ? "primary" : "secondary"}
                onClick={() => {
                  setType(ContentType.Twitter);
                }}
                size="sm"
                fullWidth={true}
              />
            </div>
            <div className="w-full flex justify-center">
              <Button
                variant="primary"
                text="Submit"
                size="sm"
                onClick={addContent}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateContentModal;
