import { useAuth } from "../auth/useAuth";

const Dashboard = () => {
  const { user, logout } = useAuth();

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ display: "flex" }}>
      
      <div style={{ flex: 3 }}>
        <h2>Dashboard</h2>
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </div>

      <div style={{ flex: 1 }}>
        <button>Complete Profile</button>
        <button onClick={logout}>Logout</button>
      </div>

    </div>
  );
};

export default Dashboard;