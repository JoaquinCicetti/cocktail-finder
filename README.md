# cocktail-finder

Search cocktails as you type, open one for its recipe, and keep your favourites.

## Motivation

This project was created to solve this React challenge:

The goal is to build an auto suggest feature. The user can type in the input search and the app
will start finding drinks when the text has 3 or more letters. The cancel button has to clear the
results.

The API endpoint that should be consumed for this purpose is: [https://www.thecocktaildb.com/api/json/v1/1/search.php?s=vodka](https://www.thecocktaildb.com/api/json/v1/1/search.php?s=vodka)

In this example “vodka” is the filter typed in the input search.
This returns a JSON list of cocktails, and the information needed in order to populate each row
of the list.

```
interface Cocktail {
    dateModified: Date;
    idDrink: string;
    strAlcoholic: string;
    strCategory: string;
    strDrink: string;
    strDrinkThumb: string;
    strGlass: string;
    strIngredient1: string;
    strIngredient2: string;
    strIngredient3: string;
    strIngredient4: string;
    strIngredient5: string;
    strIngredient6: string;
    strIngredient7: string;
    strIngredient8: string;
    strIngredient9: string;
    strIngredient10: string;
    strIngredient11: string;
    strIngredient12: string;
    strIngredient13: string;
    strIngredient14: string;
    strIngredient15: string;
    strInstructions: string;
    strMeasure1: string;
    strMeasure2: string;
    strMeasure3: string;
    strMeasure4: string;
    strMeasure5: string;
    strMeasure6: string;
    strMeasure7: string;
    strMeasure8: string;
    strMeasure9: string;
    strMeasure10: string;
    strMeasure11: string;
    strMeasure12: string;
    strMeasure13: string;
    strMeasure14: string;
    strMeasure15: string;
}
```

## Rules

- Use the React 16.8+.
- Use a Loader (indicator) while api is fetching. Please handle this case on the code.
- Use Redux with Thunk
- Implement​ ​ some​ ​ typed data ( PropTypes / Flow.js / Typescript )
- Event onPress in each item​ is not required.
- Please, don’t create more features than we are asking in this document. 😅
- Create a Readme with “​ Minimal​ ” instructions on how to run the application and specify
  the libraries that you used.

## History

- **2019.** Written in three days for the challenge above: Create React App, React 16, Redux with
  Thunk, node-sass and react-pose. As an extra, favourites were shared by every visitor through
  Firebase's real-time database. Published on GitHub Pages.
- **Later.** The Firebase project was shut down, which broke the app on load.
- **2026.** Rebuilt on Vite, React 19, Redux Toolkit and Motion. Favourites are now yours only and
  live in `localStorage`. Fixed along the way: the search waits until you stop typing, a slow old
  answer can no longer replace a newer one, special characters are escaped, API failures are shown,
  and opening a recipe no longer adds it to favourites (there is a heart button for that).

## Develop

```sh
pnpm install
pnpm dev      # http://localhost:5173
pnpm check    # types, lint, format, tests
pnpm build
```

Libraries: React, Redux Toolkit, React Redux, Motion, Flubber, Sass. Data from
[TheCocktailDB](https://www.thecocktaildb.com/).

Pushes to `master` publish `dist/` to the [lab](https://joaquincicetti.com.ar) when the
`LAB_DEPLOY_TOKEN` secret is set.
