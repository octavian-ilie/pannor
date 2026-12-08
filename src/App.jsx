import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import styled from 'styled-components';
import PrivateRoute from './PrivateRoute';
import Header from './components/Header';
import Login from "./pages/Login";
import Signup from './pages/Signup';
import Home from './pages/Home';
import Overview from './pages/My';
import NotFound from './pages/NotFound';
import Business from './pages/Business';
import { AuthContext } from "./context/auth";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

function App(props) {
  return (
    // Change value to true/false to simulate authentication
    <AuthContext.Provider value={true}>
      <AuthContext.Consumer>
        {signedin => (
          <Router>
            <Header/>
            <Container>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signin" element={<Login signedin={signedin} />} />
                <Route path="/signup/*" element={<Signup />} />
                <Route path="/business/*" element={<Business />} />
                <Route path="/my/*" element={<PrivateRoute><Overview /></PrivateRoute>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Container>
          </Router>
        )}
      </AuthContext.Consumer>
    </AuthContext.Provider>
  );
}

export default App;
