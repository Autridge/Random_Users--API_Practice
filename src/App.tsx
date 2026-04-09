import { useState, useEffect } from "react";
import AllCards from "./Components/AllCard";
import tempData from "./Components/tempData";
import UserProfile from "./Components/UserProfile";
import Header from "./Components/header";

export default function App() {
  const [users, setUsers] = useState(tempData);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    const controller = new AbortController();
    async function fetchUsers() {
      try {
        setIsLoading(true);
        setError("");

        const res = await fetch("https://randomuser.me/api/0.8/?results=12", {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Something went wrong while fetching data");
        }

        const data = await res.json();

        console.log(data);

        setUsers(data.results);
        setError("");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Fetch error", error.message);
          setError(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchUsers();

    return () => controller.abort();
  }, []);

  return (
    <section>
      <Header />
      <section className="flex justify-evenly p-10 ">
        {isLoading && <Loader />}
        {!isLoading && !error && (
          <AllCards users={users} onSelectUser={setSelectedUser} />
        )}
        {error && <ErrorMessage message={error} />}

        {selectedUser && (
          <UserProfile
            user={selectedUser}
            onClose={() => setSelectedUser(null)}
          />
        )}
      </section>
    </section>
  );
}

function ErrorMessage({ message }) {
  return (
    <p className="text-center text-[1.8rem] mt-[4rem] text-red-400 uppercase font-bold">
      ⛔ {message}
    </p>
  );
}

function Loader() {
  return <p className="text-center text-[1.8rem] mt-[4rem]">LOADING...</p>;
}
