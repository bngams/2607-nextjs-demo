export default function ProfileLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2>My Profile</h2>
      <hr />
      {children}
    </div>
  );
}