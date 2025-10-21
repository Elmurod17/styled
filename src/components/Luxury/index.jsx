import styled from "styled-components";

const LuxCard = styled.section`
  background-color: #004140;
  color: white;
  width: 307px;
  height: 500px;
  border-radius: 8px;
  margin-left: 2px;
`;
const LuxImg = styled.img`
  width: 64px;
  height: 40px;
`;
const LuxBtn = styled.button`
  width: 146px;
  height: 48px;
  font-size: 15px;
  background-color: white;
  border-radius: 25px;
  border: 0;
  color: #004140;
  margin-top: 40px;
  font-family: "Poppins", sans-serif;
`;
const LuxInfo = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 48px;
  font-family: "Poppins", sans-serif;
  margin-left: 40px;
`;

function Luxury() {
  return (
    <LuxCard>
      <LuxInfo>
        <LuxImg src="./luxury.svg" alt="" />
        <h1>LUXURY</h1>
        <p>
          <br />
          Cruise in the best car brands <br /> without the bloated prices.{" "}
          <br /> Enjoy the enhanced comfort <br /> of a luxury rental and arrive{" "}
          <br />
          in style.
        </p>
        <LuxBtn>Learn More</LuxBtn>
      </LuxInfo>
    </LuxCard>
  );
}

export default Luxury;
