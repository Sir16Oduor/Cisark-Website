export default function CredentialCard({ name, authority, detail }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{authority}</p>
      <p>{detail}</p>
    </div>
  );
}