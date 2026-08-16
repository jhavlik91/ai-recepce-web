# Produktový web — AI digitální recepce

Statický jednostránkový web k produktu. Astro, žádný runtime JavaScript,
nasazení na GitHub Pages přes GitHub Actions při každém pushi do `main`.

Živě: https://jhavlik91.github.io/ai-recepce-web/

## Vývoj

```bash
npm install
npm run dev     # http://localhost:4321/ai-recepce-web
npm run build   # statický výstup do dist/
```

## Poznámky k obsahu

- Repliky v ukázce hovoru jsou přepsané z běhu `npm run demo` v aplikaci,
  ne vymyšlené.
- Sekce „V jaké je to fázi“ píše rovnou, co je hotové a co ne. Slib, který
  produkt zatím nesplní, se u prvního pilotu stejně provalí.
- `base` v `astro.config.mjs` musí odpovídat názvu repozitáře — projektová
  stránka na GitHub Pages běží v podadresáři.
