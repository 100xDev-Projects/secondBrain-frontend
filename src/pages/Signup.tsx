import React, { useRef } from "react";
import Input from "../components/Inputs";
import Button from "../components/ui/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";

const Signup = () => {
  const usernameRef = useRef("");
  const passwordRef = useRef("");

  async function signup() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    await axios
      .post(`${BACKEND_URL}/signup`, {
        username: username,
        password: password,
      })
      .then((res) => {
        console.log(res);
        alert("Signup successful");
      })
      .catch((err) => {
        console.log(err);
      });
  }
  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center p-8">
      <div className="bg-white rounded border min-w-48 p-8">
        <Input
          reference={usernameRef}
          placeholder={"username"}
          label={"Username"}
        />
        <Input
          reference={passwordRef}
          placeholder={"password"}
          label={"Password"}
        />
        <div className="flex justify-center pt-4">
          <Button
            variant="primary"
            text="Signup"
            fullWidth={true}
            size="md"
            onClick={() => signup()}
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
