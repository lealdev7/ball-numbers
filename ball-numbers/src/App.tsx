import styled from "@emotion/styled";
import { NumberProvider } from "../src/context/NumberContext";
import { Input } from "./components/Input";
import { Display } from "./components/Display";

const Container = styled.div`
  min-height: 100vh;
  background-color: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Card = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;

function App() {
  return (
    <NumberProvider>
      <Container>
        <Card>
          <Title>🎱 Ball Numbers</Title>
          <Input />
          <Display />
        </Card>
      </Container>
    </NumberProvider>
  );
}

export default App;