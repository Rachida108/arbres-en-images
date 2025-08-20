import { useState } from "react";
import UserManagement from "./UserManagement";
import UserContributions from "./UserContributions";

const AdminDashboard = () => {
  const [selectedUserId, setSelectedUserId] = useState(null);

  return (
    <div className="admin-dashboard">
      <h1>Tableau de bord administrateur</h1>

      {selectedUserId ? (
        <UserContributions
          userId={selectedUserId}
          onBack={() => setSelectedUserId(null)}
        />
      ) : (
        <UserManagement onViewContributions={setSelectedUserId} />
      )}
    </div>
  );
};

export default AdminDashboard;
