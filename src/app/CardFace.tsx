import type { CardInstance } from "../game/types";
import { cards } from "../game/cards/definitions";
import { messages, type Language } from "./i18n";
import { CardClassificationLabel } from "./CardClassificationLabel";
import { ArtworkImage } from "./ArtworkImage";
import { getArtworkPath } from "./assets/artwork";
export function CardFace({ instance, language, isSelected, availability = "" }: {
 instance: CardInstance; language: Language; isSelected: boolean; availability?: string;
}) {
 const card = cards[instance.definitionId]; const t = messages[language];
 return <>
    <span className="card-top"><b className="cost">{card.cost}</b><span>{isSelected ? t.selectedCard : ""}</span></span>
    <CardClassificationLabel classification={card} language={language} />
    <h3>{card.name[language]}</h3>
    <ArtworkImage className="card-art" path={getArtworkPath("card", card.id)} alt="" />
    <span className="card-description">{card.description[language]}</span>
    <small className="card-availability">{availability}</small>
  </>;
}
