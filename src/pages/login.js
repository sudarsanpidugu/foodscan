import React from "react";
import Head from "next/head";
import Login from "../auth/login"; // import reusable component

const LoginPage = () => {
  return (
    <>
      <Head>
        <title>Login Page</title>
      </Head>

      <Login />
    </>
  );
};

export default LoginPage;