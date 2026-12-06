[README.md](https://github.com/user-attachments/files/35937502/README.md)
# DiyaRang: Tihar Rangoli Designer and Diyo Planner

DiyaRang is a responsive web app for designing Tihar rangoli patterns on a color grid with symmetry mode, and for planning the diyos needed to light them. It counts the diyos placed, estimates the oil, wicks, and cost, and lets users save their designs and download them as an image.

## Features

- **Rangoli designer:** paint on a grid by clicking or dragging (mouse or touch).
- **Color palette:** 9 festive colors plus an eraser.
- **Symmetry mode:** Off, 4-way (mirror) or 8-way (mirror and diagonal), applied live as you draw.
- **Adjustable grid size:** 9×9, 13×13, 17×17 or 21×21.
- **Diyo planner:** place glowing diyos on the design with the "Place diyo" tool.
- **Automatic estimates:** counts diyos placed and calculates the oil needed (ml), wicks needed and total estimated cost.
- **Editable values:** oil per diyo, wicks per diyo, oil price per litre, wick price and diyo price can all be changed.
- **Save designs:** save, open and delete named designs, stored in the browser (localStorage).
- **Download as image:** export the rangoli and diyos as a PNG file.
- **Undo and Clear:** step back up to 50 actions or start over.
- **Responsive layout:** works on desktop, tablet and mobile.

## Technologies Used

- HTML5 (structure and canvas)
- CSS3 (layout, Grid, Flexbox, responsive design)
- Vanilla JavaScript (no frameworks or libraries)
- Google Fonts (Yatra One and Mukta)

## Project Structure

```
diyarang/
├── index.html   # Page structure
├── style.css    # Styling and responsive layout
├── script.js    # App logic (drawing, symmetry, planner, saving, export)
└── README.md    # Project documentation
```

## How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/diyarang.git
   ```
2. Open the `diyarang` folder.
3. Double-click `index.html` to open it in your browser.

No installation or build step is needed. Optionally, in VS Code you can right-click `index.html` and choose **Open with Live Server**.

> An internet connection is needed to load the Google Fonts. Without one, the app still works with default system fonts.

## How to Use

1. Pick a color from the palette and set the symmetry mode.
2. Click or drag on the grid to paint your rangoli.
3. Switch the tool to **Place diyo** and click cells to place diyos.
4. Check the **Diyo plan** panel for the diyo count, oil, wicks and estimated cost. Adjust the prices to match your local market.
5. Type a name and click **Save** to keep the design, or click **Download image** to export it as a PNG.

## Notes

- Default prices (oil Rs 280 per litre, wick Rs 0.5, diyo Rs 10) and 10 ml of oil per diyo are sample estimates and can be edited.
- Saved designs are stored only in the browser they were created in.

## Author

Aarnav Poudyal, Section=D, CIS092-1 Fundamentals of Software Engineering
