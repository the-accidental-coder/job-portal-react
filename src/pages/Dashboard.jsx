import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return <p className="text-center mt-5">Loading...</p>;

    return (
        <div>
   
            <div className="container mt-4">
                <div className="row">

                    {/* Main Content */}
                    <div className="col-md-8">
                        <div className="card p-4 shadow-sm">
                            <h4>Dashboard</h4>
                            <p className="text-muted">
                                Welcome, {user.full_name || "User"}
                            </p>

                            <pre style={{ fontSize: "12px" }}>
                                {JSON.stringify(user, null, 2)}
                            </pre>
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm">
                            <h5>Profile</h5>
                            <button className="btn btn-primary w-100 mt-3">
                                Complete Profile
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;