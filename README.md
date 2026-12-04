# Pocket Planner

## Live page
https://germlkg11-ctrl.github.io/pocket-planner/

## What I built
A landing page for an imaginary phone app: header, hero with a responsive picture, a Features section built from an array, a Get started section and a footer.

## What I learned
**Why an 800-pixel window loads the 400 file (row 3).** The hero picture has `sizes="(min-width: 700px) 50vw, 100vw"`. At 800px the first condition is true, so the picture is 50vw = 400px wide. The browser picks the smallest file that is at least 400px wide on a plain screen, which is `planner-400.jpg` (400w), an exact fit. At 1200px the picture is 600px wide, so 400w is too small and the smallest file that covers it is `planner-800.jpg`.

## Screenshots
Add one at 390px and one at 1200px.
