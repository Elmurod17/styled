import styled from "styled-components";

export const SuvCard = styled.section`
  background-color: #006971;
  color: white;
  width: 307px;
  height: 500px;
  border-radius: 8px;
  margin-left: 2px;
`;

export const SuvImg = styled.img`
  width: 64px;
  height: 40px;
`;

export const SuvBtn = styled.button`
  width: 146px;
  height: 48px;
  font-size: 15px;
  background-color: white;
  border-radius: 25px;
  border: 0;
  color: #006971;
  margin-top: 40px;
  font-family: "Poppins", sans-serif;
`;
export const SuvInfo = styled.div`
  display: flex;
  flex-direction: column;
  font-family: "Poppins", sans-serif;
  margin-top: 48px;
  margin-left: 40px;
`;
function Suv() {
  return (
    <SuvCard>
      <SuvInfo>
        <SuvImg src="./suvs.svg" alt="" />
        <h1>SUVS</h1>
        <p>
          <br />
          Take an SUV for its spacious <br /> interior, power, and <br />{" "}
          versatility. Perfect for your <br /> next family vacation and <br />{" "}
          off-road adventures.
        </p>
        <SuvBtn>Learn More</SuvBtn>
      </SuvInfo>
    </SuvCard>
  );
}

export default Suv;
