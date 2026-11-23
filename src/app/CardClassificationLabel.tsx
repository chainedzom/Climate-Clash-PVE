import type { CardClassification } from "../game/types";
import { cardTypes, resourceCategories, type Language } from "./i18n";

export function CardClassificationLabel({
  classification,
  language,
}: {
  classification: CardClassification;
  language: Language;
}) {
  const { cardType, resourceCategory } = classification;
  return (
    <div className="card-classification" data-card-type={cardType}>
      <span>{cardTypes[cardType][language]}</span>
      {cardType === "action" && (
        <>
          {" / "}
          <span data-resource-category={resourceCategory}>
            {resourceCategories[resourceCategory][language]}
          </span>
        </>
      )}
    </div>
  );
}
