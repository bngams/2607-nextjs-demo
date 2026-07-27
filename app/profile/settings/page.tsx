const pageTitle = "Profile Settings";
import Counter from '@/app/components/counter/Counter';
function ProfileSettingsPage() {

  // Run on the server side
  const calculateSomething = () => {
    console.log("Doing something...");
    return 42;
  };

  return (
    <div>
      <h1>{pageTitle}</h1>
      <span>Result: {calculateSomething()}</span>
      <br />
      <Counter />
    </div>
  );
}
export default ProfileSettingsPage;