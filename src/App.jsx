import React from 'react';
import {useAuth0} from "@auth0/auth0-react";

const App = () => {
    const {
        isLoading,
        isAuthenticated,
        error,
        loginWithRedirect: login,
        logout,
        user
    } = useAuth0();
    const loginHandler = () => {
        login({authorizationParams: {screen_hint: "signup"}}).then((result) => console.log(result));
    }
    const logoutHandler = () => {
        logout({logoutParams: {returnTo: window.location.origin}}).then((result) => console.log(result));
    }
    if (isLoading) return <h1 className="text-center text-purple-500">Loading...</h1>
    if(error) return <h1 className="text-red-500 text-center">{error}</h1>;
    return (
        <div
            className="min-h-screen flex items-center  justify-center p-10 bg-gradient-to-l from-purple-500 via-red-400 to-pink-50 shadow-md">
            <div
                className="w-full max-w-md shadow-lg rounded-lg bg-white  flex flex-col items-center px-8 py-4">
                {
                    isAuthenticated ? (<div>
                            <h1 className="text-2xl font-extrabold text-center">User
                                Profile</h1>
                            <div
                                className="flex items-center justify-center">
                                <img src={user.picture} alt="user picture"
                                     className="rounded-full w-full"/>
                            </div>
                            <h1 className="text-lg font-bold text-gray-700 text-center">Name: {user.nickname}</h1>
                            <p className="text-sm text-gray-500 text-center">Email: {user.email}</p>
                            <button
                                onClick={logoutHandler}
                                className="w-full bg-purple-400 px-3 py-2 m-4 rounded-xl shadow-md transition transform hover:scale-105">Logout
                            </button>
                        </div>) :
                        <>
                            <h1 className="text-2xl font-extrabold">
                                Welcome to React Auth0
                            </h1>
                            <button
                                onClick={loginHandler}
                                className="w-full bg-purple-400 px-3 py-2 m-4 rounded-xl shadow-md transition transform hover:scale-105">SignUp
                            </button>
                            <button
                                onClick={() => login()}
                                className="w-full bg-purple-400 px-3 py-2 m-4 rounded-xl shadow-md transition transform hover:scale-105">Login
                            </button>
                        </>
                }
            </div>
        </div>
    );
};

export default App;

