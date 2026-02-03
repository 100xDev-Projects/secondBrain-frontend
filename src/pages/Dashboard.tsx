import { useState } from "react";
import Card from "../components/Card";
import CreateContentModal from "../components/CreateContentModal";
import Button from "../components/ui/Button";
import PlusIcon from "../icons/PlusIcon";
import ShareIcon from "../icons/ShareIcon";
import Sidebar from "../components/Sidebar";
import { useContent } from "../hooks/useContent";
import axios from "axios";
import { BACKEND_URL } from "../config";

function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);

  const { contents } = useContent();

  if (!contents) return <h1>No Contents</h1>;

  return (
    <div className="">
      <Sidebar />
      <div className="p-4 ml-72 min-h-screen bg-gray-100">
        <CreateContentModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
        />
        <div className="flex justify-end gap-4">
          <Button
            variant="primary"
            text="Add Content"
            size="md"
            startIcon={<PlusIcon size="md" />}
            onClick={() => {
              setModalOpen(true);
            }}
          />
          <Button
            variant="secondary"
            text="Share Brain"
            size="md"
            endIcon={<ShareIcon size="md" />}
            onClick={async () => {
              const response = await axios.post(
                `${BACKEND_URL}/brain/share`,
                {
                  share: true, 
                },
                {
                  headers: {
                    Authorization: `${localStorage.getItem("token")}`, 
                  },
                },
              );

              const shareUrl = `http://localhost:5173/share/${response.data.message}`;
              alert(shareUrl);
            }}
          />
        </div>

        <div className="flex flex-wrap mt-2 gap-8 w-full">
          {/* <Card
            type="twitter"
            link="https://x.com/Ashutosh_7x7/status/2018102672663154732"
            title="First Tweet"
          /> */}
          {/* <Card
            type="youtube"
            link="https://www.youtube.com/watch?v=xB60P7ybtP8"
            title="First video"
          /> */}
          {contents.map((content) => (
            <Card
              key={content?.link}
              type={content?.type}
              link={content?.link}
              title={content?.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
