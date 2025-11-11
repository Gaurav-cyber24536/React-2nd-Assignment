import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
 let profileUrl = "https://api.github.com/users/{username}";
  let profileRepos = "https://api.github.com/users/{username}/repos";
  let [username, setUsername] = useState({
    username: "",
  });
  let [data, setData] = useState(null);
  let [userRepos, setUserrepos] = useState([]);
  let [errors, setErrors] = useState("");
  let regUsername = '^[A-Za-z][A-Za-z0-9_]{7,29}$'

  
  useEffect(() => {
    axios
      .get(profileUrl)
      .then((res) => {
        console.log("data fetched", res);
        setUserData(res.data);
      })
      .catch((err) => {
        console.log("Error", err);
      });
  }, []);

  const collectDta = (event) => {
    let { value, name } = event.target;
    //  console.log("name :",name,"value :",value);
    if (value.length > 0) {
      setErrors("Please enter a username");
    } 
    setUsername({ ...setUserData, [name]: value });
  };
  const submitData = (event) => {
    event.preventDefault();
    console.log("received value", state);
  };
  return (
    <>
      <div className="main-container">
        <h1 className="title">Github Profile Viewer</h1>
        <div className="input-box">
          <form action="" onSubmit={submitData}>
            <input
              onClick={collectDta}
              type="text"
              name="username"
              id="username"
              placeholder="view profile"
            />
            {errors.username && errors.username.length > 0 ? (
              <p className="alertText">{errors.username}</p>
            ) : null}
          </form>
          <button className="btn btn-danger" type="submit" value="submit">
            Search
          </button>
        </div>

        <div id="reposContainer">
          {data && (
            <div className="bg-white shadow-md rounded-xl p-6 w-96 text-center">
              <img
                src={data.avatar_url}
                alt={data.name}
                className="rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold">{data.name}</h2>
              <p className="text-gray-500">@{data.login}</p>
              <p className="mt-2 text-gray-600">
                {data.bio || "No bio available."}
              </p>

              <div className="flex justify-around mt-4 text-gray-700">
                <div>
                  <span className="font-semibold">{data.followers}</span>
                  Followers :
                </div>
                <div>
                  <span className="font-semibold">{data.following}</span>
                  Following :
                </div>
                <div>
                  <span className="font-semibold">{data.public_repos}</span>
                  Repository :
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}


export default App;
