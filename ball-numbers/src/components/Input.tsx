import styled from "@emotion/styled";
import { useNumbers } from "../context/NumberContext";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: #6b7280;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

const StyledInput = styled.input`
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    border-color: #22c55e;
  }
`;

export function Input() {
  const { setInput } = useNumbers();

  return (
    <Wrapper>
      <Label>Números separados por espaço</Label>
      <StyledInput
        type="text"
        placeholder="Ex: 7 42 13 5 88 31"
        onChange={(e) => setInput(e.target.value)}
      />
    </Wrapper>
  );
}