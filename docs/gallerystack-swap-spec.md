# GalleryStack Photo Swap — Reusable Instruction Template

To replace any PhotoPlaceholder with a GalleryStack in Home.tsx or Pages.tsx:

1. Import GalleryStack if not already:
   `import { GalleryStack } from '../components/GalleryStack'`

2. Replace:
   `<PhotoPlaceholder label="XXX" className="YYY" />`
   with:
   ```tsx
   <GalleryStack
     placeholderLabels={['标签1', '标签2', '标签3', '标签4']}
     className="YYY"
   />
   ```

3. In src/index.css, update `.YYY` to:
   ```css
   .YYY { height: clamp(200px, 28vw, 360px); max-width: 520px; width: 100%; }
   ```

4. Run `pnpm build:local` to test locally, then deploy with standard deploy script.
