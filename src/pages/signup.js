import React from "react";
import Head from "next/head";
import Signup from "@/auth/signup";

const SignupPage = () => {
  return (
    <>
      <Head>
        <title>Signup Page</title>
      </Head>

      <Signup />
    </>
  );
};

export default SignupPage;