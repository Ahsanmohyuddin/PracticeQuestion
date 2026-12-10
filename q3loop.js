function triangle(a, b, c) {
  if (a + b > c && a + c > b && b + c > a) {
    if (a === b && b === c && a === c) {
      console.log("Equilateral, Not right-angled");
    } else if (a === b || b === c || a === c) {
      if (a * a + b * b === c * c) console.log("Isosceles, Right-angled");
      else {
        console.log("Isosceles, Not right-angled");
      }
    } else if (a !== b && b !== c && c !== a) {
      if (a * a + b * b === c * c) console.log("Scalene, Right-angled");
      else {
        console.log("Scalene, Not right-angled");
      }
    }
  } else {
    console.log("Invalid triangle");
  }
}
triangle(13, 5, 12);
