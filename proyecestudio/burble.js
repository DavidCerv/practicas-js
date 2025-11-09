function createFrame(strings) {
    if (!strings || strings.length === 0) {
      console.log("********");
      console.log("* *");
      console.log("********");
      return;
    }
  
    let maxLength = 0;
    for (const str of strings) {
      maxLength = Math.max(maxLength, str.length);
    }
  
    const border = "*".repeat(maxLength + 4);
    console.log(border);
  
    for (const str of strings) {
      const padding = " ".repeat(maxLength - str.length);
      console.log(`* ${str}${padding} *`);
    }
  
    console.log(border);
  }
  
  createFrame(['midu', 'madeval', 'educalvolpz']);
  
  // Resultado:
  // ********
  // * a    *
  // * bb   *
  // * ccc  *
  // * dddd *
  // ********