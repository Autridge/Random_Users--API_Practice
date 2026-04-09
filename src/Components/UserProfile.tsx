function upperCaseChar(name: string): string {
  const arr = name.split(" ");

  if (name === "string") {
    return name[0].toUpperCase() + name.slice(1);
  }

  return arr
    .map((name) => {
      return name[0].toUpperCase() + name.slice(1);
    })
    .join(" ");
}

export default function UserProfile({ user, onClose }) {
  return (
    <section className="flex flex-col items-center gap-2 px-10 py-6 bg-[#f5f5f5]  rounded-xl shadow-xl">
      {/* cover image  */}

      <button
        className="bg-linear-to-r from-red-500 to-orange-500 px-2 rounded text-[#f5f5f5] cursor-pointer transition duration-300 hover:scale-120 self-end"
        onClick={onClose}
      >
        Close
      </button>
      <img className="rounded-full" src={user.picture.large} alt={user.name} />
      <h2 className="font-bold text-2xl">
        {upperCaseChar(user.name.first)} {upperCaseChar(user.name.last)}{" "}
        <span className="bg-linear-to-r from-red-500 to-orange-500 text-[#f5f5f5] text-lg rounded-full px-2 font-light mx-0">
          {upperCaseChar(user.gender[0])}
        </span>
        <p className="text-sm font-light text-gray-500 text-center">
          {user.username}
        </p>
      </h2>
      <p>
        <span className="uppercase font-light text-gray-500">Email:</span>{" "}
        {user.email}
      </p>
      <p>
        <span className="uppercase font-light text-gray-500">Phone:</span>{" "}
        {user.phone}
      </p>
      <p>
        <span className="uppercase font-light text-gray-500">Location:</span>{" "}
        {upperCaseChar(user.location.city)},{" "}
        {upperCaseChar(user.location.state)}
        <p className="text-end">{upperCaseChar(user.location.street)}</p>
      </p>
    </section>
  );
}
