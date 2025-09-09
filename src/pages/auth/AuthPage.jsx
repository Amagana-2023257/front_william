import React from "react";
import { Navbar } from "../../components/nav/NavBar";
import { Footer } from "../../components/nav/Footer";
import { Login } from "../../components/authForm/Login";

export const AuthPage = () => (
  <>
    <Navbar />
    <Login />
    <Footer />
  </>
);
