import React from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Register from "./components/common/Register";
import Login from "./components/common/Login";
import Layout from "./components/common/Layout";
import Feed from "./components/pages/Feed";
import AddProblems from "./components/pages/AddProblems";
import MyProblems from "./components/pages/MyProblems";

const Approutes = () => {
  const { token } = useSelector((state) => state.user);

  return (
    <BrowserRouter>
      <Routes>
        {!token ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Layout />}>
              <Route index element={<Feed />} />
              <Route path="/addProblem" element={<AddProblems/>}></Route>
                <Route path="/myProblems" element={<MyProblems/>}></Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default Approutes;
