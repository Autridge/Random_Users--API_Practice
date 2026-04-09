export default function Card({ user, onSelectUser }) {
  return (
    <section onClick={() => onSelectUser(user)} className="cursor-pointer">
      {/* {all cards} */}
      <img
        className="flex rounded-sm transition duration-300 hover:scale-110"
        src={user?.picture.large}
        alt=""
      />
    </section>
  );
}
