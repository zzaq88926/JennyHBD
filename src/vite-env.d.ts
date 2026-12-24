/// <reference types="vite/client" />

// CSS Modules declaration
declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export default classes;
}

// Image declarations
declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.JPG" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.JPEG" {
  const content: string;
  export default content;
}

// Video declarations
declare module "*.mp4" {
  const content: string;
  export default content;
}

declare module "*.mov" {
  const content: string;
  export default content;
}

declare module "*.MOV" {
  const content: string;
  export default content;
}
