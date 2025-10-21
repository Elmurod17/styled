import styled from "styled-components";

export const SedansCard = styled.section`
  background-color: #e28625;
  color: white;
  width: 307px;
  height: 500px;
  border-radius: 8px;
`;

export const SedansImg = styled.img`
  width: 64px;
  height: 40px;
`;

export const SedansBtn = styled.button`
  width: 146px;
  height: 48px;
  font-size: 15px;
  background-color: white;
  border-radius: 25px;
  border: 0;
  color: #e28625;
  margin-left: 40px;
  margin-top: 45px;
  font-family: "Poppins", sans-serif;
`;
export const SedansInfo = styled.div`
  display: flex;
  font-family: "Poppins", sans-serif;
  flex-direction: column;
  margin-top: 48px;
  margin-left: 40px;
`;

const SedansP = styled.p`
  margin-top: 36px;
`;

function Sedans() {
  return (
    <SedansCard>
      <SedansInfo>
        <SedansImg src="./sedans.svg" alt="" />
        <h1>SEDANS</h1>
        <SedansP>
          Choose a sedan for its <br /> affordability and excellent <br /> fuel
          economy. Ideal for <br /> cruising in the city or on <br /> your next
          road trip.
        </SedansP>
      </SedansInfo>
      <SedansBtn>Learn More</SedansBtn>
    </SedansCard>
  );
}

export default Sedans;
