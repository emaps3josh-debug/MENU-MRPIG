# Mr. Pig Cochinita

App React/Vite para menu digital de Mr. Pig Cochinita.

## Imagenes asignadas

- Logo: `public/assets/logo.webp`
- Tacos: `public/assets/tacos.webp`
- Tacos gratinados: `public/assets/tacos-gratinados.webp`
- Panuchos: `public/assets/panuchos.webp`
- Torta: `public/assets/torta.webp`
- Torta especial: `public/assets/torta-especial.webp`
- Costra: `public/assets/costra.webp`
- Chilaquiles: `public/assets/chilaquiles.webp`
- Nachos: `public/assets/nachos.webp`
- Promo cervezas: `public/assets/promo-cervezas.webp`
- Promo cocteles: `public/assets/promo-cocteles.webp`
- Promo mundialista $300: `public/assets/promo-mundialista-300.webp`
- Promo mundialista $350: `public/assets/promo-mundialista-350.webp`

No hay imagenes pendientes de asignacion manual.

## Desarrollo local

Instala Node.js LTS y Git. Luego, desde esta carpeta:

```bash
npm install
npm run dev
```

Abre la URL que muestre Vite, normalmente `http://127.0.0.1:5173`.

## Build local

```bash
npm run build
npm run preview
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "Deploy Mr Pig menu app"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra a Vercel y elige `Add New Project`.
2. Importa el repositorio de GitHub.
3. Usa estos ajustes:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Publica el proyecto.
