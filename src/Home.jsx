function Home({ username, onLogout }) {
  return (
    <div className="box">
      <h2>Hello there, {username}! 👋</h2>
      <p>You have successfully logged in.</p>

      <button onClick={onLogout}>Log Out</button>
    </div>
  );
}

export default Home;