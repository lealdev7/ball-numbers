import styled from "@emotion/styled";
import { useNumbers } from "../context/NumberContext";
import { Ball } from "./Ball";

const Box = styled.div`
  min-height: 100px;
  border: 2px dashed #e5e7eb;
  border-radius: 10px;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const EmptyText = styled.p`
  color: #9ca3af;
  font-size: 1rem;
  margin: 0;
`;

export function Display() {
  const { numbers } = useNumbers();

  return (
    <Box>
      {numbers.length === 0 ? (
        <EmptyText>Sem entrada</EmptyText>
      ) : (
        numbers.map((num, index) => <Ball key={index} value={num} />)
      )}
    </Box>
  );
}