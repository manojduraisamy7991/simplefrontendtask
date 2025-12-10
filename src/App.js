import { useState, useEffect } from "react";

const USER_API = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [userData, setUserList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUserList();
  }, []);

  const getUserList = async () => {
    setLoading(true);
    try {
      const res = await fetch(USER_API);
      const data = await res.json();
      setUserList(data);
    } catch (err) {
      console.log("Someting went wrong");
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return <div>User List Loading .... </div>;
  }
  if (userData.length === 0) {
    return <div>User List Empty </div>;
  }
  return (
    <div className="App">
      <h1>User List</h1>
      {userData.map((_user) => {
        return (
          <div key={_user.id}>
            <h2>Name - {_user.name}</h2>
            <h4> {_user.email}</h4>
          </div>
        );
      })}
    </div>
  );
}
