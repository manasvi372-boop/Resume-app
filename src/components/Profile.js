function Profile({ email }) {
  return (
    <div className="card shadow p-3 m-3">
      <h5>Contact</h5>
      <p>Email: {email}</p>
    </div>
  );
}
export default Profile;