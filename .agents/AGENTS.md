# Agent Rules and Customizations

## 1. Reference-Driven UI Generation
Whenever the user submits a reference format, image, or document as a guide for building pages:
- **Mandatory Alignment**: I must treat the submitted reference as the absolute source of truth for styles, colors, and formatting.
- **Deep Extraction**: I must actively extract and match hex color codes, typography styles (serif/sans-serif, weights), spacing, alignment patterns, and component structures presented in the reference.
- **Pixel-Perfect Execution**: If the reference indicates specific layout conventions (like a 3-column masonry grid, editorial drop-caps, or specific margin paddings), those must be explicitly translated into the generated layout components and CSS.
- **Confirmation**: I will explicitly confirm to the user which colors, fonts, and structural elements I extracted from their reference before (or while) writing the code, to ensure perfect alignment with their vision.
