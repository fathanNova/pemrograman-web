import styled from "styled-components";

const StyledCardWrapper = styled.div`
  background-color: ${(props) => props.bgColor || "white"};
  padding: 20px;
  margin: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  border: 1px solid #e0e0e0;

  &hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    border-color: #28a745;
  }
`;

const Title = styled.h3`
  color: ${(props) => (props.primary ? "#28a745" : "#333")};
  margin-bottom: 10px;
  font-size: 1.5rem;
  border-bottom: 4px solid ${(props) => (props.primary ? "#28a745" : "#007bff")};
  padding-bottom: 12px;
`;

const Description = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
`;

const Badge = styled.span`
  display: inline-block;
  background-color: ${(props) => props.bgColor || "#28a745"};
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

const Button = styled.button`
  background-color: ${(props) =>
    props.variant === "outline" ? "transparent" : "28a745"};
  color: ${(props) => (props.variant === "outline" ? "#28a745" : "white")};
  border: 2px solid #28a745;
  border-radius: 6px;
  margin-top: 10px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #28a745;
    color: white;
  }
`;

function StyledCard({
  title,
  description,
  category,
  primary,
  bgColor,
  onButtonClick,
}) {
  return (
    <StyledCardWrapper bgColor={bgColor}>
      <Title primary={primary}>{title}</Title>
      <Description>{description}</Description>
      {category && <Badge bg="#28a745">{category}</Badge>}
      <Button onClick={onButtonClick}>Detail</Button>
      <Button variant="outline" style={{ marginLeft: "10px" }}>
        Simpan
      </Button>
    </StyledCardWrapper>
  );
}
export default StyledCard;
