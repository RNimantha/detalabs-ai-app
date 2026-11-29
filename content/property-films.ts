export const propertyFilms = [
  {
    id: "hero_villa_film",
    title: "A hillside villa, brought to life.",
    category: "Property film",
    description: "A cinematic exterior film showing the architecture, setting and approach to a hillside home.",
    format: "landscape",
  },
  {
    id: "floorplan_walkthrough",
    title: "From floor plan to walkthrough.",
    category: "Off-plan presentation",
    description: "A walkthrough with the floor plan in view, helping buyers understand how the rooms connect.",
    format: "landscape",
  },
  {
    id: "photos_to_film",
    title: "Nine photos. One property film.",
    category: "Listing content",
    description: "Existing listing photos become a flowing film, from the approach to the spaces inside.",
    format: "portrait",
  },
  {
    id: "model_to_film",
    title: "The model sets the scene.",
    category: "3D-controlled production",
    description: "A photoreal film made from a 3D model, with the model guiding the building geometry and camera movement.",
    format: "square",
  },
  {
    id: "before_after",
    title: "A site today. A finished-space visualisation.",
    category: "Construction-site content",
    description: "A side-by-side demonstration of site footage and a visualisation of the finished interior. The finished space is digitally generated.",
    format: "square",
  },
  {
    id: "reel_exterior",
    title: "An exterior made for the feed.",
    category: "Vertical social reel",
    description: "A vertical villa exterior film for property campaigns and social feeds.",
    format: "vertical",
  },
  {
    id: "reel_presenter",
    title: "Put a presenter in the picture.",
    category: "Vertical social reel",
    description: "A presenter-led interior reel demonstrating another way to introduce a property on social.",
    format: "vertical",
  },
] as const;

export type PropertyFilm = (typeof propertyFilms)[number];
