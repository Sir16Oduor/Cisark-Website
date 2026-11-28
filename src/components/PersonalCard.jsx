export default function PersonCard({ name, title, bio }) {
  return (
    <div>
      <h3>{name}</h3>
      <p><strong>{title}</strong></p>
      <p>{bio}</p>
    </div>
  );
}
