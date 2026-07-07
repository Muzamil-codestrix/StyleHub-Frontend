import "../styles/Profile.css";

export default function ProfilePage() {
  const email = localStorage.getItem("email");

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">👤</div>

        <h1>User Profile</h1>

        <div className="profile-info">
          <p>
            <span>Email:</span> {email}
          </p>
          <p>
            <span>Status:</span> Active User
          </p>
        </div>

        <button className="profile-btn">Edit Profile</button>
      </div>
    </div>
  );
}
