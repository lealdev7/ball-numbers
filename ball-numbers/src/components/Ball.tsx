import styled from "@emotion/styled";

interface BallProps {
  value: string;
}

const BallCircle = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #22c55e;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.1rem;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
  flex-shrink: 0;
`;

export function Ball({ value }: BallProps) {
  return <BallCircle>{value}</BallCircle>;
}