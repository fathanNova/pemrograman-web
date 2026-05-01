import { useState } from "react";
import styled from "styled-components";

const Card = styled.article`
  border-radius: 18px;
  overflow: hidden;
  background-color: #ffffff;
  border: 1px solid #e8eaf6;
  box-shadow: 0 16px 28px rgba(15, 23, 42, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 24px 48px rgba(15, 23, 42, 0.14);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
`;

const CardBody = styled.div`
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const Title = styled.h2`
  font-size: 1.15rem;
  margin: 0;
  color: #1f2937;
`;

const Description = styled.p`
  margin: 0;
  color: #4b5563;
  line-height: 1.6;
  flex: 1;
`;

const CategoryBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding: 6px 14px;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.01em;
`;

const ActionButton = styled.button`
  border: none;
  border-radius: 12px;
  padding: 12px 18px;
  color: white;
  background-color: #2563eb;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;

  &:hover {
    background-color: #1d4ed8;
    transform: translateY(-1px);
  }
`;

function GalleryCard({ item }) {
  const [liked, setLiked] = useState(false);
  const { image, title, description, category } = item;

  const badgeColors = {
    Travel: "#0f766e",
    Food: "#b91c1c",
    Nature: "#15803d",
    Design: "#7c3aed",
    Culture: "#c2410c",
    Portrait: "#0ea5e9",
  };

  const handleLike = () => {
    setLiked((prev) => !prev);
  };

  return (
    <Card>
      <Image src={image} alt={title} />
      <CardBody>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
          <Title>{title}</Title>
          <CategoryBadge style={{ backgroundColor: badgeColors[category] || "#334155" }}>
            {category}
          </CategoryBadge>
        </div>
        <Description>{description}</Description>
        <ActionButton onClick={handleLike} style={{ backgroundColor: liked ? "#dc2626" : "#2563eb" }}>
          {liked ? "Unlike" : "Like"}
        </ActionButton>
      </CardBody>
    </Card>
  );
}

export default GalleryCard;
