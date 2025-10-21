import React from "react";
import Sedans from "./components/Sedans";
import Suv from "./components/Suv";
import Luxury from "./components/Luxury";
import styled from "styled-components";

const Container = styled.section`
  display: flex;
  justify-content: center;
  margin-top: 100px;
`;

function App() {
  return (
    <Container>
      <Sedans />
      <Suv />
      <Luxury />
    </Container>
  );
}

export default App;
