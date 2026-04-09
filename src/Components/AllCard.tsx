import Card from "./Card";

export default function AllCards({ users, onSelectUser }) {
  return (
    <section className="bg-[#f5f5f5] relative grid grid-cols-[4rem_4rem_4rem] grid-rows-[auto_auto] gap-[1.4rem]  drop-shadow-sm p-4 rounded">
      {users?.map(({ user }) => (
        <Card key={user.email} user={user} onSelectUser={onSelectUser} />
      ))}
    </section>
  );
}
